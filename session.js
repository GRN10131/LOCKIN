
let members = [];
let subjects = [];

const memberList = document.getElementById("member-list");
const attendeeCount = document.getElementById("attendee-count");
const selectAllButton = document.getElementById("select-all");
const startButton = document.getElementById("start-session");
const subjectSelect = document.getElementById("subject");
const organiserSelect = document.getElementById("organiser");
const errorMessage = document.getElementById("error-message");

// Load members and subjects from Supabase
async function loadSetupData() {
    memberList.textContent = "Loading group members...";
    startButton.disabled = true;

    try {
        const [memberResult, subjectResult] = await Promise.all([
            window.lockinSupabase
                .from("members")
                .select("id, display_name")
                .eq("active", true)
                .order("display_name"),

            window.lockinSupabase
                .from("subjects")
                .select("id, name")
                .eq("active", true)
                .order("sort_order")
        ]);

        if (memberResult.error) throw memberResult.error;
        if (subjectResult.error) throw subjectResult.error;

        members = memberResult.data || [];
        subjects = subjectResult.data || [];

        if (!members.length) {
            throw new Error("No active members found.");
        }

        if (!subjects.length) {
            throw new Error("No active subjects found.");
        }

        renderMembers();
        renderSubjects();
        updateAttendeeCount();

        startButton.disabled = false;

    } catch (error) {
        console.error("LOCKIN: Setup loading failed:", error);

        memberList.textContent =
            "Could not load group members or subjects.";

        errorMessage.textContent =
            "There was a problem connecting to the database. Please refresh.";
    }
}

// Render members
function renderMembers() {
    memberList.innerHTML = "";

    members.forEach(member => {
        const label = document.createElement("label");
        label.className = "member-card";

        const initials = member.display_name
            .split(" ")
            .map(part => part[0])
            .join("")
            .slice(0, 2);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = member.id;
        checkbox.checked = true;

        const customCheckbox = document.createElement("span");
        customCheckbox.className = "custom-checkbox";

        const initialsElement = document.createElement("span");
        initialsElement.className = "member-initials";
        initialsElement.textContent = initials;

        const nameElement = document.createElement("span");
        nameElement.className = "member-name";
        nameElement.textContent = member.display_name;

        label.append(
            checkbox,
            customCheckbox,
            initialsElement,
            nameElement
        );

        memberList.appendChild(label);
    });
}

// Render subjects
function renderSubjects() {
    subjectSelect.innerHTML =
        '<option value="">Choose a subject...</option>';

    subjects.forEach(subject => {
        const option = document.createElement("option");
        option.value = subject.id;
        option.textContent = subject.name;

        subjectSelect.appendChild(option);
    });
}

// Get selected member records
function getSelectedMembers() {
    const selectedIds = [
        ...memberList.querySelectorAll("input:checked")
    ].map(input => input.value);

    return members.filter(member =>
        selectedIds.includes(member.id)
    );
}

// Update organiser dropdown
function updateOrganiserOptions() {
    const selected = getSelectedMembers();
    const previous = organiserSelect.value;

    organiserSelect.innerHTML =
        '<option value="">Choose the organiser...</option>';

    selected.forEach(member => {
        const option = document.createElement("option");
        option.value = member.id;
        option.textContent = member.display_name;

        organiserSelect.appendChild(option);
    });

    if (selected.some(member => member.id === previous)) {
        organiserSelect.value = previous;
    } else if (selected.length === 1) {
        organiserSelect.value = selected[0].id;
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

// Create a permanent session in Supabase
async function startSession() {
    const attendees = getSelectedMembers();
    const subjectId = subjectSelect.value;
    const organiserId = organiserSelect.value;

    errorMessage.textContent = "";

    if (!attendees.length) {
        errorMessage.textContent =
            "Please select at least one attendee.";
        return;
    }

    if (!organiserId) {
        errorMessage.textContent =
            "Please choose the session organiser.";
        return;
    }

    if (!subjectId) {
        errorMessage.textContent =
            "Please choose a subject.";
        return;
    }

    startButton.disabled = true;
    startButton.textContent = "Creating session...";

    try {
        // Create the session
        const { data: session, error: sessionError } =
            await window.lockinSupabase
                .from("sessions")
                .insert({
                    subject_id: subjectId,
                    organiser_id: organiserId,
                    status: "active"
                })
                .select("id")
                .single();

        if (sessionError) throw sessionError;

        // Record everyone attending
        const attendanceRecords = attendees.map(member => ({
            session_id: session.id,
            member_id: member.id
        }));

        const { error: attendanceError } =
            await window.lockinSupabase
                .from("attendance")
                .insert(attendanceRecords);

        if (attendanceError) {
            console.error(
                "Session created, but attendance failed:",
                attendanceError
            );

            throw new Error(
                "The session was created, but attendance could not be saved. Please tell the developer before trying again."
            );
        }

        // Keep the existing active-session page working
        const organiser = members.find(
            member => member.id === organiserId
        );

        const subject = subjects.find(
            item => item.id === subjectId
        );

        sessionStorage.setItem(
            "lockinAttendees",
            JSON.stringify(
                attendees.map(member => member.display_name)
            )
        );

        sessionStorage.setItem(
            "lockinAttendeeIds",
            JSON.stringify(
                attendees.map(member => member.id)
            )
        );

        sessionStorage.setItem(
            "lockinSubject",
            subject.name
        );

        sessionStorage.setItem(
            "lockinSubjectId",
            subject.id
        );

        sessionStorage.setItem(
            "lockinOrganiser",
            organiser.display_name
        );

        sessionStorage.setItem(
            "lockinOrganiserId",
            organiser.id
        );

        sessionStorage.setItem(
            "lockinSessionId",
            session.id
        );

        console.log(
            "LOCKIN: Session successfully created:",
            session.id
        );

        window.location.href = "active-session.html";

    } catch (error) {
        console.error("LOCKIN: Could not start session:", error);

        errorMessage.textContent =
            error.message || "Could not create the session.";

        startButton.disabled = false;
        startButton.innerHTML =
            'Start session <span>→</span>';
    }
}

startButton.addEventListener("click", startSession);

// Load the page
loadSetupData();
