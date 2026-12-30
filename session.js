
let members = [];

const memberList = document.getElementById("member-list");
const attendeeCount = document.getElementById("attendee-count");
const selectAllButton = document.getElementById("select-all");
const startButton = document.getElementById("start-session");
const subjectSelect = document.getElementById("subject");
const organiserSelect = document.getElementById("organiser");
const errorMessage = document.getElementById("error-message");

// Load active members from Supabase
async function loadMembers() {
    memberList.innerHTML = "<p>Loading group members...</p>";
    startButton.disabled = true;

    try {
        const { data, error } = await window.lockinSupabase
            .from("members")
            .select("display_name")
            .eq("active", true)
            .order("display_name");

        if (error) throw error;

        if (!data || data.length === 0) {
            throw new Error("No active group members were found.");
        }

        members = data.map(member => member.display_name);

        renderMembers();
        updateAttendeeCount();

        startButton.disabled = false;

    } catch (error) {
        console.error("LOCKIN: Could not load members:", error);

        memberList.innerHTML = "";
        errorMessage.textContent =
            "We couldn't load the group members. Please refresh the page.";

    }
}

// Create member selection cards
function renderMembers() {
    memberList.innerHTML = "";

    members.forEach(name => {
        const label = document.createElement("label");
        label.className = "member-card";

        const initials = name
            .split(" ")
            .map(part => part[0])
            .join("")
            .slice(0, 2);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = name;
        checkbox.checked = true;

        const customCheckbox = document.createElement("span");
        customCheckbox.className = "custom-checkbox";

        const initialsElement = document.createElement("span");
        initialsElement.className = "member-initials";
        initialsElement.textContent = initials;

        const nameElement = document.createElement("span");
        nameElement.className = "member-name";
        nameElement.textContent = name;

        label.append(
            checkbox,
            customCheckbox,
            initialsElement,
            nameElement
        );

        memberList.appendChild(label);
    });
}

function getSelectedMembers() {
    return [...memberList.querySelectorAll("input:checked")]
        .map(input => input.value);
}

// Update organiser choices
function updateOrganiserOptions() {
    const selected = getSelectedMembers();
    const previous = organiserSelect.value;

    organiserSelect.innerHTML =
        '<option value="">Choose the organiser...</option>';

    selected.forEach(name => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        organiserSelect.appendChild(option);
    });

    if (selected.includes(previous)) {
        organiserSelect.value = previous;
    } else if (selected.length === 1) {
        organiserSelect.value = selected[0];
    }
}

function updateAttendeeCount() {
    const selected = getSelectedMembers().length;

    attendeeCount.textContent =
        `${selected} ${selected === 1 ? "member" : "members"} selected`;

    selectAllButton.textContent =
        selected === members.length
            ? "Deselect everyone"
            : "Select everyone";

    updateOrganiserOptions();
}

memberList.addEventListener("change", updateAttendeeCount);

selectAllButton.addEventListener("click", () => {
    const selected = getSelectedMembers().length;
    const selectEveryone = selected !== members.length;

    memberList.querySelectorAll("input").forEach(input => {
        input.checked = selectEveryone;
    });

    updateAttendeeCount();
});

// Start session
startButton.addEventListener("click", () => {
    const attendees = getSelectedMembers();
    const subject = subjectSelect.value;
    const organiser = organiserSelect.value;

    errorMessage.textContent = "";

    if (attendees.length === 0) {
        errorMessage.textContent =
            "Please select at least one attendee.";
        return;
    }

    if (!organiser) {
        errorMessage.textContent =
            "Please choose the session organiser.";
        return;
    }

    if (!subject) {
        errorMessage.textContent =
            "Please choose a subject.";
        return;
    }

    sessionStorage.setItem(
        "lockinAttendees",
        JSON.stringify(attendees)
    );

    sessionStorage.setItem("lockinSubject", subject);
    sessionStorage.setItem("lockinOrganiser", organiser);

    window.location.href = "active-session.html";
});

// Start loading
loadMembers();
