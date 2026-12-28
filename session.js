
const members = [
    "Grzegorz",
    "Wojtek",
    "Sean",
    "Matthew",
    "Rupert",
    "Jake",
    "Jacob W"
];

const memberList = document.getElementById("member-list"); 
const attendeeCount = document.getElementById("attendee-count");
const selectAllButton = document.getElementById("select-all");
const startButton = document.getElementById("start-session");
const subjectSelect = document.getElementById("subject");
const organiserSelect = document.getElementById("organiser");
const errorMessage = document.getElementById("error-message");

// Create member selection cards
members.forEach(name => {
    const label = document.createElement("label");
    label.className = "member-card";

    const initials = name
        .split(" ")
        .map(part => part[0])
        .join("")
        .slice(0, 2);

    label.innerHTML = `
        <input type="checkbox" value="${name}" checked>
        <span class="custom-checkbox"></span>
        <span class="member-initials">${initials}</span>
        <span class="member-name">${name}</span>
    `;

    memberList.appendChild(label);
});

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

updateAttendeeCount();
