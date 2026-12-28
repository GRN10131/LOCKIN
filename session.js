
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

// Get selected members
function getSelectedMembers() {
    return [...memberList.querySelectorAll("input:checked")]
        .map(input => input.value);
}

// Update attendee counter
function updateAttendeeCount() {
    const selected = getSelectedMembers().length;

    attendeeCount.textContent =
        `${selected} ${selected === 1 ? "member" : "members"} selected`;

    selectAllButton.textContent =
        selected === members.length
            ? "Deselect everyone"
            : "Select everyone";
}

// Listen for member selection changes
memberList.addEventListener("change", updateAttendeeCount);

// Select or deselect all members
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

    errorMessage.textContent = "";

    if (attendees.length === 0) {
        errorMessage.textContent =
            "Please select at least one attendee.";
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

    sessionStorage.setItem(
        "lockinSubject",
        subject
    );

    window.location.href = "active-session.html";
});

// Initial setup
updateAttendeeCount();
