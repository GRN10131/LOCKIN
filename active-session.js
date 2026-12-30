
const $ = id => document.getElementById(id);

const supabase = window.lockinSupabase;

const subject = sessionStorage.getItem("lockinSubject") || "";
const subjectId = sessionStorage.getItem("lockinSubjectId") || "";
const sessionId = sessionStorage.getItem("lockinSessionId") || "";
const organiser = sessionStorage.getItem("lockinOrganiser") || "";
const organiserId = sessionStorage.getItem("lockinOrganiserId") || "";

let attendees = JSON.parse(
    sessionStorage.getItem("lockinAttendees") || "[]"
);

let attendeeIds = JSON.parse(
    sessionStorage.getItem("lockinAttendeeIds") || "[]"
);

let allAttendeeIds = attendeeIds.slice();
let allAttendees = attendees.slice();

let members = [];
let categories = [];
let subtopics = [];
let current = null;
let category = null;
let currentAttendees = [];
let completed = [];
let ratings = {};
let saving = false;

// Display the correct section
function show(id) {
    ["library", "subtopics", "work", "ratings"].forEach(section => {
        $(section).classList.toggle("hidden", section !== id);
    });
}

// Convert database category name into the existing display name
function displayCategory(name) {
    if (name === "Ratio and Proportion") {
        return "Ratio, Proportion and Rates of Change";
    }

    return name;
}

// Load all session data
async function initialiseSession() {
    $("subject-name").textContent = subject || "No subject selected";

    if (!supabase || !subjectId || !sessionId || !attendees.length) {
        showError("Session details are missing. Please return to setup.");
        return;
    }

    try {
        const [categoryResult, subtopicResult, memberResult] =
            await Promise.all([

                supabase
                    .from("topic_categories")
                    .select("id, name, sort_order")
                    .eq("subject_id", subjectId)
                    .order("sort_order"),

                supabase
                    .from("subtopics")
                    .select("id, category_id, name, sort_order")
                    .eq("active", true)
                    .order("sort_order"),

                supabase
                    .from("members")
                    .select("id, display_name")
                    .eq("active", true)
                    .order("display_name")
            ]);

        if (categoryResult.error) throw categoryResult.error;
        if (subtopicResult.error) throw subtopicResult.error;
        if (memberResult.error) throw memberResult.error;

        categories = categoryResult.data || [];

        const categoryIds = categories.map(item => item.id);

        subtopics = (subtopicResult.data || []).filter(item =>
            categoryIds.includes(item.category_id)
        );

        members = memberResult.data || [];

        if (!categories.length || !subtopics.length) {
            throw new Error("No revision categories or subtopics were found.");
        }

        await loadCompletedWork();

        renderPeople();
        renderCategories();

        $("done-count").textContent = completed.length;

    } catch (error) {
        console.error("LOCKIN: Could not load session:", error);
        showError(error.message || "Could not load the session.");
    }
}

function showError(message) {
    $("library").innerHTML = `
        <h2>Something went wrong</h2>
        <p>${message}</p>
        <p>Please check the browser console for more information.</p>
    `;
}

// Load previously completed subtopics and ratings
async function loadCompletedWork() {
    const { data, error } = await supabase
        .from("session_subtopics")
        .select("id, subtopic_id")
        .eq("session_id", sessionId);

    if (error) throw error;

    completed = [];

    const records = data || [];

    if (!records.length) return;

    const recordIds = records.map(item => item.id);

    const { data: resultData, error: resultError } = await supabase
        .from("subtopic_results")
        .select("session_subtopic_id, member_id, confidence_rating")
        .in("session_subtopic_id", recordIds);

    if (resultError) throw resultError;

    records.forEach(record => {
        const topic = subtopics.find(
            item => item.id === record.subtopic_id
        );

        const topicCategory = topic
            ? categories.find(item => item.id === topic.category_id)
            : null;

        const savedRatings = {};

        (resultData || [])
            .filter(item => item.session_subtopic_id === record.id)
            .forEach(item => {
                savedRatings[item.member_id] = item.confidence_rating;
            });

        completed.push({
            topic: topic?.name || "Unknown subtopic",
            category: topicCategory
                ? displayCategory(topicCategory.name)
                : "",
            subtopicId: record.subtopic_id,
            sessionSubtopicId: record.id,
            ratings: savedRatings
        });
    });
}

// Display current attendees
function renderPeople() {
    $("attendees").replaceChildren();

    attendees.forEach(name => {
        const chip = document.createElement("span");
        chip.className = "chip";
        chip.textContent = name;
        $("attendees").appendChild(chip);
    });

    $("manage-attendance").classList.toggle("hidden", !organiserId);
    $("add-person").classList.toggle("hidden", !organiserId);
}

// Display topic categories
function renderCategories() {
    $("categories").replaceChildren();

    categories.forEach(item => {
        const topics = subtopics.filter(
            topic => topic.category_id === item.id
        );

        const button = document.createElement("button");
        button.className = "category";

        const heading = document.createElement("b");
        heading.textContent = displayCategory(item.name);

        const count = document.createElement("span");
        count.textContent = `${topics.length} subtopics`;

        button.append(heading, count);

        button.onclick = () => openCategory(item);

        $("categories").appendChild(button);
    });

    $("done-count").textContent = completed.length;
}

// Open a category
function openCategory(item) {
    category = item;

    $("category-title").textContent = displayCategory(item.name);
    $("topic-list").replaceChildren();

    const topics = subtopics.filter(
        topic => topic.category_id === item.id
    );

    topics.forEach(topic => {
        const done = completed.some(
            record => record.subtopicId === topic.id
        );

        const button = document.createElement("button");
        button.className = "topic";
        button.disabled = done;

        button.textContent = done
            ? `${topic.name} ✓ Done`
            : `${topic.name} →`;

        button.onclick = () => {
            current = topic;

            // Record who is present when this subtopic starts.
            currentAttendees = attendeeIds.slice();

            $("current-topic").textContent = topic.name;
            $("current-category").textContent =
                displayCategory(item.name);

            renderResources(topic.name);

            show("work");
        };

        $("topic-list").appendChild(button);
    });

    show("subtopics");
}

// Existing revision resources
function renderResources(topic) {
    const container = $("resource-list");
    container.replaceChildren();

    const resources = window.LOCKIN_RESOURCES?.[topic] || [];

    if (!resources.length) {
        const message = document.createElement("p");
        message.className = "resource-empty";
        message.textContent =
            "We're adding resources for this category. Check back soon!";

        container.appendChild(message);
        return;
    }

    resources.forEach(resource => {
        const card = document.createElement("article");
        card.className = "resource-card";

        const provider = document.createElement("small");
        provider.className = "resource-provider";
        provider.textContent = resource.provider;

        const title = document.createElement("h4");
        title.textContent = resource.title;

        const description = document.createElement("p");
        description.textContent =
            resource.description.replaceAll("{topic}", topic);

        const link = document.createElement("a");
        link.className = "resource-link";
        link.href = resource.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = resource.buttonText || "Open resource";

        card.append(provider, title, description, link);
        container.appendChild(card);
    });
}

// Display confidence rating controls
function renderRatings() {
    ratings = {};
    $("rating-list").replaceChildren();

    currentAttendees.forEach(memberId => {
        const member = members.find(
            item => item.id === memberId
        );

        if (!member) return;

        const row = document.createElement("div");
        row.className = "rating-row";

        const person = document.createElement("span");
        person.className = "rating-name";
        person.textContent = member.display_name;

        const buttons = document.createElement("div");
        buttons.className = "rating-buttons";

        [1, 2, 3, 4, 5].forEach(value => {
            const button = document.createElement("button");
            button.textContent = value;
            button.setAttribute(
                "aria-label",
                `${member.display_name}: confidence ${value}`
            );

            button.onclick = () => {
                ratings[memberId] = value;

                [...buttons.children].forEach((item, index) => {
                    item.classList.toggle(
                        "selected",
                        index + 1 === value
                    );
                });
            };

            buttons.appendChild(button);
        });

        row.append(person, buttons);
        $("rating-list").appendChild(row);
    });

    $("rating-error").textContent = "";
}

// Save completed subtopic and confidence ratings
async function saveRatings() {
    if (saving) return;

    const missing = currentAttendees.filter(
        id => !ratings[id]
    );

    if (missing.length) {
        const names = missing.map(id =>
            members.find(item => item.id === id)?.display_name || id
        );

        $("rating-error").textContent =
            `Please enter a rating for ${names.join(", ")}.`;

        return;
    }

    saving = true;
    $("save-rating").disabled = true;
    $("save-rating").textContent = "Saving...";

    try {
        // First create the completed subtopic record.
        const { data: sessionSubtopic, error: subtopicError } =
            await supabase
                .from("session_subtopics")
                .insert({
                    session_id: sessionId,
                    subtopic_id: current.id,
                    completed_at: new Date().toISOString()
                })
                .select("id")
                .single();

        if (subtopicError) throw subtopicError;

        // Then save every attendee's individual rating.
        const resultRecords = currentAttendees.map(memberId => ({
            session_subtopic_id: sessionSubtopic.id,
            member_id: memberId,
            confidence_rating: ratings[memberId],
            rated_at: new Date().toISOString()
        }));

        if (resultRecords.length) {
            const { error: ratingError } = await supabase
                .from("subtopic_results")
                .insert(resultRecords);

            if (ratingError) {
                console.error(
                    "Subtopic saved, but ratings failed:",
                    ratingError
                );

                throw new Error(
                    "The subtopic was saved, but some ratings could not be saved. Please check Supabase before trying again."
                );
            }
        }

        completed.push({
            topic: current.name,
            category: displayCategory(category.name),
            subtopicId: current.id,
            sessionSubtopicId: sessionSubtopic.id,
            ratings: { ...ratings }
        });

        current = null;
        currentAttendees = [];
        ratings = {};

        $("done-count").textContent = completed.length;

        renderCategories();
        show("library");

    } catch (error) {
        console.error("LOCKIN: Could not save subtopic:", error);
        $("rating-error").textContent =
            error.message || "Could not save the ratings.";
    } finally {
        saving = false;
        $("save-rating").disabled = false;
        $("save-rating").textContent = "Save ratings →";
    }
}

// Attendance management
function renderAttendanceManager() {
    const list = $("manage-attendance-list");
    list.replaceChildren();

    if (!attendees.length) {
        const message = document.createElement("p");
        message.textContent = "Nobody is currently marked as attending.";
        list.appendChild(message);
        return;
    }

    attendees.forEach(name => {
        const row = document.createElement("div");
        row.className = "manage-attendance-row";

        const label = document.createElement("span");
        label.textContent = name;

        const button = document.createElement("button");
        button.className = "leave-button";
        button.textContent = "Mark as left";

        button.onclick = () => markAsLeft(name);

        row.append(label, button);
        list.appendChild(row);
    });
}

async function markAsLeft(name) {
    const index = attendees.indexOf(name);
    if (index === -1) return;

    if (!confirm(`Mark ${name} as having left the session?`)) {
        return;
    }

    const memberId = attendeeIds[index];

    const { error } = await supabase
        .from("attendance")
        .update({
            departure_at: new Date().toISOString()
        })
        .eq("session_id", sessionId)
        .eq("member_id", memberId)
        .is("departure_at", null);

    if (error) {
        console.error("LOCKIN: Could not update attendance:", error);
        $("attendance-error").textContent =
            "Could not update attendance. Please try again.";
        return;
    }

    attendees.splice(index, 1);
    attendeeIds.splice(index, 1);

    currentAttendees = currentAttendees.filter(
        id => id !== memberId
    );

    delete ratings[memberId];

    renderPeople();
    renderAttendanceManager();

    if (!$("ratings").classList.contains("hidden")) {
        const savedRatings = { ...ratings };
        renderRatings();

        Object.entries(savedRatings).forEach(([id, value]) => {
            if (ratings[id] !== undefined) return;

            ratings[id] = value;

            const memberIndex = currentAttendees.indexOf(id);
            const row = $("rating-list").children[memberIndex];

            if (row) {
                [...row.querySelectorAll("button")].forEach(
                    (button, index) => {
                        button.classList.toggle(
                            "selected",
                            index + 1 === value
                        );
                    }
                );
            }
        });
    }
}

// Add a late arrival
function openArrival() {
    const select = $("late-person");
    select.replaceChildren();

    members
        .filter(member => !allAttendeeIds.includes(member.id))
        .forEach(member => {
            const option = document.createElement("option");
            option.value = member.id;
            option.textContent = member.display_name;
            select.appendChild(option);
        });

    $("arrival-error").textContent = "";

    if (!select.options.length) {
        $("arrival-error").textContent =
            "Everyone is already attending.";
    }

    $("arrival-modal").classList.remove("hidden");
}

async function confirmArrival() {
    const memberId = $("late-person").value;

    if (!memberId) {
        $("arrival-error").textContent =
            "Everyone is already attending.";
        return;
    }

    const member = members.find(item => item.id === memberId);
    if (!member) return;

    const { error } = await supabase
        .from("attendance")
        .insert({
            session_id: sessionId,
            member_id: memberId,
            arrival_at: new Date().toISOString()
        });

    if (error) {
        console.error("LOCKIN: Could not add attendee:", error);
        $("arrival-error").textContent =
            "Could not add this attendee. Please try again.";
        return;
    }

    attendees.push(member.display_name);
    attendeeIds.push(memberId);
    allAttendees.push(member.display_name);
    allAttendeeIds.push(memberId);

    renderPeople();

    $("arrival-modal").classList.add("hidden");
}

// End session and save its summary
async function endSession() {
    const values = completed.flatMap(item =>
        Object.values(item.ratings)
    );

    const average = values.length
        ? (
            values.reduce((total, value) => total + value, 0) /
            values.length
        ).toFixed(1)
        : "—";

    $("summary-line").textContent =
        `${subject} · ${allAttendees.length} attendees · Organised by ${organiser}`;

    $("summary-content").replaceChildren();

    const box = document.createElement("div");
    box.className = "summary-box";

    const count = document.createElement("strong");
    count.textContent = completed.length;

    const countLabel = document.createElement("p");
    countLabel.textContent = "Subtopics completed";

    const averageValue = document.createElement("strong");
    averageValue.textContent = average;

    const averageLabel = document.createElement("p");
    averageLabel.textContent = "Average confidence";

    box.append(count, countLabel, averageValue, averageLabel);
    $("summary-content").appendChild(box);

    if (completed.length) {
        const list = document.createElement("ul");

        completed.forEach(item => {
            const entry = document.createElement("li");
            entry.textContent = item.topic;
            list.appendChild(entry);
        });

        $("summary-content").appendChild(list);
    } else {
        const message = document.createElement("p");
        message.textContent = "No subtopics completed.";
        $("summary-content").appendChild(message);
    }

    $("summary-content").appendChild(
        document.createTextNode("Your session data is saved in LOCKIN.")
    );

    $("end-session").disabled = true;
    $("end-session").textContent = "Ending session...";

    try {
        const endedAt = new Date().toISOString();

        // Record departure for everyone still attending.
        if (attendeeIds.length) {
            const { error: attendanceError } = await supabase
                .from("attendance")
                .update({ departure_at: endedAt })
                .eq("session_id", sessionId)
                .is("departure_at", null);

            if (attendanceError) throw attendanceError;
        }

        // Finish the session.
        const { error: sessionError } = await supabase
            .from("sessions")
            .update({
                ended_at: endedAt,
                status: "completed",
                summary: `${completed.length} subtopics completed. Average confidence: ${average}.`
            })
            .eq("id", sessionId);

        if (sessionError) throw sessionError;

        $("summary-modal").classList.remove("hidden");

    } catch (error) {
        console.error("LOCKIN: Could not end session:", error);

        $("end-session").disabled = false;
        $("end-session").textContent = "End session";

        alert(
            "There was a problem ending the session. Your saved subtopic records have not been deleted. Check the console for details."
        );
    }
}

// Button events
$("back").onclick = () => show("library");

$("complete").onclick = () => {
    renderRatings();
    show("ratings");
};

$("cancel-rating").onclick = () => show("work");

$("save-rating").onclick = saveRatings;

$("change-topic").onclick = () => openCategory(category);

$("manage-attendance").onclick = () => {
    renderAttendanceManager();
    $("attendance-error").textContent = "";
    $("attendance-modal").classList.remove("hidden");
};

$("close-attendance").onclick = () => {
    $("attendance-modal").classList.add("hidden");
};

$("add-person").onclick = openArrival;

$("close-arrival").onclick = () => {
    $("arrival-modal").classList.add("hidden");
};

$("confirm-arrival").onclick = confirmArrival;

$("end-session").onclick = endSession;

$("finish").onclick = () => {
    [
        "lockinAttendees",
        "lockinAttendeeIds",
        "lockinSubject",
        "lockinSubjectId",
        "lockinOrganiser",
        "lockinOrganiserId",
        "lockinSessionId"
    ].forEach(key => sessionStorage.removeItem(key));

    location.href = "index.html";
};

// Start
if (subject === "Mathematics") {
    initialiseSession();
} else if (subject) {
    showError(
        `${subject} workspace coming next. We're building Mathematics first.`
    );
} else {
    showError("No subject has been selected.");
}
