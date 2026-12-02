
// ============================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// Customize your portfolio by changing the text inside quotes.
// ============================================================

const MY_NAME = "Luqman";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO = "❄️ Winter is coming, so I'm cooking 🧪 to stay warm.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/";

const LINKEDIN_URL = "https://www.linkedin.com/";

const SKILLS = [
    "Binge-Watcher"
];

const HOBBIES = [
    "♟️ Chess",
    "🎨 Poster Design",
    "🤖 Robotics & Tinkering",
    "🎵 Music"
];

const PROJECTS = [
    "Weather JSON Explorer | Fetched live weather data using JavaScript",
    "AI Study Buddy | Interactive prompt assistant powered by Groq API",
    "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];


// ============================================================
// DO NOT EDIT BELOW THIS LINE UNLESS YOU KNOW JAVASCRIPT
// ============================================================


// Apply website colors

document.documentElement.style.setProperty(
    "--accent", THEME_COLOR
);

document.documentElement.style.setProperty(
    "--background", BACKGROUND_COLOR
);

document.documentElement.style.setProperty(
    "--card", CARD_COLOR
);


// Display personal details

document.getElementById("nameHeading").textContent = MY_NAME;

document.getElementById("branchBadge").textContent = MY_BRANCH;

document.getElementById("bioText").textContent = MY_BIO;

document.getElementById("footerName").textContent = MY_NAME;

document.getElementById("copyrightName").textContent = MY_NAME;

document.getElementById("year").textContent =
    new Date().getFullYear();


// Social media links

document.getElementById("githubLink").href = GITHUB_URL;

document.getElementById("linkedinLink").href = LINKEDIN_URL;


// Display skills

const skillsList = document.getElementById("skillsList");

SKILLS.forEach(function(skill) {

    const skillCard = document.createElement("span");

    skillCard.className = "skill-pill";

    skillCard.textContent = skill;

    skillsList.appendChild(skillCard);

});


// Display projects

const projectsGrid = document.getElementById("projectsGrid");

PROJECTS.forEach(function(project, index) {

    const parts = project.split("|");

    const title = parts[0].trim();

    const description = parts.slice(1).join("|").trim();

    const projectCard = document.createElement("article");

    projectCard.className = "project-card";

    const number = document.createElement("span");

    number.className = "project-number";

    number.textContent =
        "PROJECT " + String(index + 1).padStart(2, "0");

    const heading = document.createElement("h3");

    heading.textContent = title;

    const details = document.createElement("p");

    details.textContent = description || "A project I'm exploring.";

    projectCard.append(number, heading, details);

    projectsGrid.appendChild(projectCard);

});


// Display hobbies

const hobbiesGrid = document.getElementById("hobbiesGrid");

function addHobbyCard(hobbyText) {

    const hobbyCard = document.createElement("article");

    hobbyCard.className = "hobby-card";

    const firstSpace = hobbyText.indexOf(" ");

    const hasEmojiLabel = firstSpace > 0;

    const icon = document.createElement("span");

    icon.className = "hobby-icon";

    icon.textContent = hasEmojiLabel
        ? hobbyText.slice(0, firstSpace)
        : "✦";

    const label = document.createElement("span");

    label.className = "hobby-label";

    label.textContent = hasEmojiLabel
        ? hobbyText.slice(firstSpace + 1)
        : hobbyText;

    hobbyCard.append(icon, label);

    hobbiesGrid.appendChild(hobbyCard);

}

HOBBIES.forEach(addHobbyCard);


// Add new hobby using the input box

const hobbyInput = document.getElementById("hobbyInput");

const addHobbyButton =
    document.getElementById("addHobbyButton");

const hobbyMessage =
    document.getElementById("hobbyMessage");


function addTypedHobby() {

    const newHobby = hobbyInput.value.trim();

    if (!newHobby) {

        hobbyMessage.textContent =
            "Please type a hobby first.";

        hobbyInput.focus();

        return;
    }

    addHobbyCard(newHobby);

    hobbyInput.value = "";

    hobbyMessage.textContent =
        "Added: " + newHobby;

    hobbyInput.focus();

}


addHobbyButton.addEventListener(
    "click",
    addTypedHobby
);


hobbyInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTypedHobby();

    }

});


// Mobile navigation menu

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");


menuToggle.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});
