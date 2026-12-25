
// ==============================
// SKILL SEARCH
// ==============================

const searchInput = document.getElementById("skillSearch");
const filterButtons = document.querySelectorAll(".filter");
const skillCards = document.querySelectorAll(".skill-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "All";

function filterSkills() {

    const searchTerm = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    skillCards.forEach(card => {

        const name = card.querySelector("h3").textContent.toLowerCase();

        const description = card.querySelector("p").textContent.toLowerCase();

        const category = card.dataset.category.toLowerCase();

        const matchesSearch =
            name.includes(searchTerm) ||
            description.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory.toLowerCase();

        const show = matchesSearch && matchesCategory;

        card.style.display = show ? "block" : "none";

        if (show) {
            visibleCount++;
        }

    });

    noResults.hidden = visibleCount !== 0;
}


// Search event
searchInput.addEventListener("input", filterSkills);


// ==============================
// CATEGORY FILTER
// ==============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterSkills();

    });

});


// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close mobile menu after clicking a link
navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ==============================
// SKILLSWAP REGISTRATION FORM
// ==============================

const joinForm = document.getElementById("joinForm");

const formMessage = document.getElementById("formMessage");


joinForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const teach = document.getElementById("teach").value.trim();

    const learn = document.getElementById("learn").value.trim();


    // Validate form fields
    if (!name || !teach || !learn) {

        formMessage.textContent = "Please fill in all fields.";

        formMessage.className = "form-message error";

        return;

    }


    // Display confirmation message
    formMessage.textContent =
        `Thank you, ${name}! Your SkillSwap interest has been submitted successfully. You can teach ${teach} and want to learn ${learn}.`;

    formMessage.className = "form-message success";


    // Reset form
    joinForm.reset();

});


// ==============================
// INITIALIZE WEBSITE
// ==============================

filterSkills();

console.log("SkillSwap website loaded successfully!");
