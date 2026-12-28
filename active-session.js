
const MEMBERS = [
    "Grzegorz", "Wojtek", "Sean", "Matthew",
    "Rupert", "Jake", "Jacob W"
];

/* 
 * LOCKIN Mathematics library
 * Pearson Edexcel GCSE Mathematics Higher.
 */
const LIBRARY = {
    "Number": [
        "Ordering positive and negative numbers",
        "Four operations and place value",
        "Order of operations and inverse operations",
        "Factors, multiples, primes, HCF and LCM",
        "Prime factorisation",
        "Systematic listing and the product rule for counting",
        "Powers, roots and estimating powers and roots",
        "Integer and fractional indices",
        "Exact calculations with fractions and multiples of π",
        "Surds: simplifying and rationalising denominators",
        "Standard form",
        "Fractions, decimals and recurring decimals",
        "Fractions in ratio problems",
        "Fractions and percentages as operators",
        "Units and compound measures",
        "Estimation and checking calculations",
        "Rounding, truncation and error intervals",
        "Upper and lower bounds"
    ],
    "Algebra": [
        "Algebraic notation and vocabulary",
        "Substitution into expressions and formulae",
        "Expressions, equations, formulae and identities",
        "Collecting like terms and simplifying expressions",
        "Expanding single and multiple brackets",
        "Factorising expressions and quadratics",
        "Algebraic fractions",
        "Laws of indices in algebra",
        "Rearranging formulae and changing the subject",
        "Algebraic identities, arguments and proof",
        "Functions, inverse functions and composite functions",
        "Coordinates in all four quadrants",
        "Straight-line graphs and equations of lines",
        "Gradients, intercepts and parallel or perpendicular lines",
        "Quadratic graphs, roots and turning points",
        "Completing the square to find turning points",
        "Sketching linear, quadratic, cubic and reciprocal graphs",
        "Exponential and trigonometric graphs",
        "Translations and reflections of graphs",
        "Graphs in real-life and non-standard contexts",
        "Gradients and areas under graphs",
        "Equation of a circle and tangents to a circle",
        "Solving linear equations",
        "Solving quadratic equations: factorising, completing the square and formula",
        "Simultaneous equations: linear and linear",
        "Simultaneous equations: linear and quadratic",
        "Numerical methods and iteration",
        "Forming and solving equations from problems",
        "Linear inequalities in one and two variables",
        "Quadratic inequalities",
        "Generating sequences from term-to-term and position-to-term rules",
        "Special sequences: triangular, square, cube and Fibonacci",
        "Arithmetic, quadratic and geometric sequences",
        "Finding the nth term of linear and quadratic sequences"
    ],
    "Ratio, Proportion and Rates of Change": [
        "Converting units and compound units",
        "Scale factors, scale drawings and maps",
        "Expressing one quantity as a fraction of another",
        "Writing and simplifying ratios",
        "Sharing amounts in a ratio",
        "Ratio in context: mixing, scaling and concentration",
        "Multiplicative relationships, ratios and fractions",
        "Proportion as equality of ratios",
        "Connecting ratios, fractions and linear functions",
        "Percentages, percentage change and original values",
        "Simple interest and financial mathematics",
        "Direct proportion",
        "Inverse proportion",
        "Equations for direct and inverse proportion",
        "Compound measures: speed, density and pressure",
        "Comparing lengths, areas and volumes using ratios",
        "Gradient as a rate of change",
        "Graphs of direct and inverse proportion",
        "Average and instantaneous rates of change",
        "Gradients of chords and tangents",
        "Growth and decay, including compound interest",
        "Iterative processes in growth and decay"
    ],
    "Geometry and Measures": [
        "Geometrical notation, diagrams and symmetry",
        "Constructions: perpendicular and angle bisectors",
        "Constructions: perpendicular lines and loci",
        "Angles at a point, on a line and vertically opposite",
        "Angles in parallel lines",
        "Angles in triangles and polygons",
        "Properties of triangles and quadrilaterals",
        "Congruence: SSS, SAS, ASA and RHS",
        "Geometrical reasoning and proof",
        "Congruent and similar shapes",
        "Reflections, rotations, translations and enlargements",
        "Fractional and negative scale factors",
        "Combined transformations and invariance",
        "Circle terminology and properties",
        "Circle theorems: angles, radii, tangents and chords",
        "Geometrical problems on coordinate axes",
        "Properties of 3D shapes",
        "Plans and elevations of 3D shapes",
        "Units of length, area, volume, mass and capacity",
        "Measuring lengths and angles",
        "Bearings, maps and scale drawings",
        "Area of triangles, parallelograms and trapezia",
        "Volume of prisms and cylinders",
        "Perimeter and area of circles and composite shapes",
        "Surface area and volume of spheres, pyramids and cones",
        "Surface area and volume of composite solids",
        "Arc lengths, sector angles and areas of sectors",
        "Similarity: length, area and volume scale factors",
        "Pythagoras' theorem",
        "Trigonometry in right-angled triangles",
        "Pythagoras and trigonometry in 2D and 3D",
        "Exact trigonometric values",
        "Sine rule and cosine rule",
        "Area of a triangle using ½ab sin C",
        "Translations as vectors",
        "Vector notation, addition and subtraction",
        "Scalar multiplication of vectors",
        "Vector diagrams, column vectors and geometric proof"
    ],
    "Probability": [
        "Recording outcomes and experimental frequencies",
        "Frequency tables and frequency trees",
        "Randomness, fairness and equally likely outcomes",
        "Expected outcomes and relative frequency",
        "Theoretical probability and the probability scale",
        "Exhaustive and mutually exclusive events",
        "Systematic listing, grids and possibility spaces",
        "Venn diagrams and set notation",
        "Combined events and tree diagrams",
        "Independent and dependent events",
        "Conditional probability"
    ],
    "Statistics": [
        "Populations, samples and sampling methods",
        "Limitations and bias in sampling",
        "Frequency tables and grouped data",
        "Bar charts, pie charts and pictograms",
        "Vertical line charts and time-series graphs",
        "Histograms with equal class intervals",
        "Histograms with unequal class intervals",
        "Cumulative frequency graphs",
        "Box plots",
        "Mean, median, mode and modal class",
        "Range, quartiles and interquartile range",
        "Comparing distributions and considering outliers",
        "Describing populations using statistics",
        "Scatter graphs and bivariate data",
        "Correlation and the difference between correlation and causation",
        "Lines of best fit, interpolation and extrapolation"
    ]
};

const $ = id => document.getElementById(id);

const subject = sessionStorage.getItem("lockinSubject") || "";
const attendees = JSON.parse(sessionStorage.getItem("lockinAttendees") || "[]");
const organiser = sessionStorage.getItem("lockinOrganiser") || "";

let allAttendees = attendees.slice();
let current = null;
let category = null;
let currentAttendees = [];
let completed = [];
let ratings = {};

function show(id) {
    ["library", "subtopics", "work", "ratings"].forEach(section => {
        $(section).classList.toggle("hidden", section !== id);
    });
}

function renderPeople() {
    $("attendees").innerHTML = "";

    attendees.forEach(name => {
        const chip = document.createElement("span");
        chip.className = "chip";
        chip.textContent = name;
        $("attendees").appendChild(chip);
    });

    // Organiser-only controls
    $("manage-attendance").classList.toggle("hidden", !organiser);
    $("add-person").classList.toggle("hidden", !organiser);
}

function renderAttendanceManager() {
    const list = $("manage-attendance-list");
    list.innerHTML = "";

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

function markAsLeft(name) {
    const index = attendees.indexOf(name);
    if (index === -1) return;

    if (!confirm(`Mark ${name} as having left the session?`)) {
        return;
    }

    attendees.splice(index, 1);

    // Remove them from the current unfinished rating check-in.
    currentAttendees = currentAttendees.filter(person => person !== name);
    delete ratings[name];

    renderPeople();
    renderAttendanceManager();

    if (!$("ratings").classList.contains("hidden")) {
        renderRatingsPreservingSelections();
    }
}

function renderRatingsPreservingSelections() {
    const savedRatings = { ...ratings };

    renderRatings();

    Object.entries(savedRatings).forEach(([name, value]) => {
        if (!currentAttendees.includes(name)) return;

        ratings[name] = value;

        const rows = [...$("rating-list").children];
        const row = rows.find(
            item => item.querySelector(".rating-name")?.textContent === name
        );

        if (row) {
            [...row.querySelectorAll(".rating-buttons button")]
                .forEach((button, index) => {
                    button.classList.toggle(
                        "selected",
                        index + 1 === value
                    );
                });
        }
    });
}

function renderCategories() {
    $("categories").innerHTML = "";

    Object.entries(LIBRARY).forEach(([name, topics]) => {
        const button = document.createElement("button");
        button.className = "category";

        const heading = document.createElement("b");
        heading.textContent = name;

        const count = document.createElement("span");
        count.textContent = `${topics.length} subtopics`;

        button.append(heading, count);
        button.onclick = () => openCategory(name);

        $("categories").appendChild(button);
    });
}

function renderResources(topic, categoryName) {
    const container = $("resource-list");
    container.replaceChildren();

    const resources = window.LOCKIN_RESOURCES?.[categoryName] || [];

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


function openCategory(name) {
    category = name;
    $("category-title").textContent = name;
    $("topic-list").innerHTML = "";

    LIBRARY[name].forEach(topic => {
        const done = completed.some(item => item.topic === topic);

        const button = document.createElement("button");
        button.className = "topic";
        button.disabled = done;
        button.textContent = `${topic} ${done ? "✓ Done" : "Select →"}`;

        button.onclick = () => {
            current = topic;

            // Snapshot attendees at the start of this subtopic.
            currentAttendees = attendees.slice();

                   $("current-topic").textContent = topic;
            $("current-category").textContent = category;

            // Load revision resources for this subtopic.
            renderResources(topic, category);

            show("work");
        };

        $("topic-list").appendChild(button);
    });

    show("subtopics");
}

function renderRatings() {
    ratings = {};
    $("rating-list").innerHTML = "";

    currentAttendees.forEach(name => {
        const row = document.createElement("div");
        row.className = "rating-row";

        const person = document.createElement("span");
        person.className = "rating-name";
        person.textContent = name;

        const buttons = document.createElement("div");
        buttons.className = "rating-buttons";

        [1, 2, 3, 4, 5].forEach(value => {
            const button = document.createElement("button");
            button.textContent = value;
            button.setAttribute("aria-label", `${name}: confidence ${value}`);

            button.onclick = () => {
                ratings[name] = value;

                [...buttons.children].forEach((item, index) => {
                    item.classList.toggle("selected", index + 1 === value);
                });
            };

            buttons.appendChild(button);
        });

        row.append(person, buttons);
        $("rating-list").appendChild(row);
    });
}

function saveRatings() {
    const missing = currentAttendees.filter(name => !ratings[name]);

    if (missing.length) {
        $("rating-error").textContent =
            `Please enter a rating for ${missing.join(", ")}.`;
        return;
    }

    completed.push({
        topic: current,
        category,
        attendees: currentAttendees.slice(),
        ratings: { ...ratings }
    });

    $("done-count").textContent = completed.length;

    current = null;
    currentAttendees = [];

    show("library");
    renderCategories();
}

$("subject-name").textContent = subject || "No subject selected";

if (!subject || !attendees.length) {
    $("library").innerHTML =
        "<h2>Session details missing</h2><p>Please return to setup and start again.</p>";
} else if (subject !== "Mathematics") {
    $("library").innerHTML =
        `<h2>${subject} workspace coming next</h2><p>We're building the Mathematics library first. Other subjects will be added afterwards.</p>`;
}

renderPeople();

if (subject === "Mathematics") {
    renderCategories();
}

$("back").onclick = () => show("library");

$("complete").onclick = () => {
    renderRatings();
    show("ratings");
};

$("cancel-rating").onclick = () => show("work");
$("save-rating").onclick = saveRatings;
$("change-topic").onclick = () => openCategory(category);

// Open attendance management
$("manage-attendance").onclick = () => {
    renderAttendanceManager();
    $("attendance-error").textContent = "";
    $("attendance-modal").classList.remove("hidden");
};

$("close-attendance").onclick = () => {
    $("attendance-modal").classList.add("hidden");
};

// Add late arrival
$("add-person").onclick = () => {
    const select = $("late-person");
    select.innerHTML = "";

    MEMBERS.filter(name => !allAttendees.includes(name)).forEach(name => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
    });

    $("arrival-error").textContent = "";
    $("arrival-modal").classList.remove("hidden");
};

$("close-arrival").onclick = () => {
    $("arrival-modal").classList.add("hidden");
};

$("confirm-arrival").onclick = () => {
    const name = $("late-person").value;

    if (!name) {
        $("arrival-error").textContent =
            "Everyone is already attending.";
        return;
    }

    attendees.push(name);
    allAttendees.push(name);

    renderPeople();
    $("arrival-modal").classList.add("hidden");
};

// End session
$("end-session").onclick = () => {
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

    $("summary-content").innerHTML =
        `<div class="summary-box">
            <strong>${completed.length}</strong>
            <p>Subtopics completed</p>
            <strong>${average}</strong>
            <p>Average confidence</p>
        </div>` +
        (completed.length
            ? `<ul>${completed.map(item => `<li>${item.topic}</li>`).join("")}</ul>`
            : "<p>No subtopics completed.</p>") +
        "<p>This is a browser preview only. Nothing has been saved to Supabase yet.</p>";

    $("summary-modal").classList.remove("hidden");
};

$("finish").onclick = () => {
    sessionStorage.removeItem("lockinAttendees");
    sessionStorage.removeItem("lockinSubject");
    sessionStorage.removeItem("lockinOrganiser");

    location.href = "index.html";
};
