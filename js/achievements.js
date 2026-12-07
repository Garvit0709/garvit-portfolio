
// ==========================================
// ACHIEVEMENTS DATABASE
// ==========================================

const achievements = [

    {
        title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
        organization: "Oracle",
        category: "certification",
        label: "Professional Certification",
        date: "Issued: 3 April 2026 | Valid until: 3 April 2028",
        image: "oracle-ai.webp",
        description:
            "Professional certification in Oracle Cloud Infrastructure AI Foundations."
    },

    {
        title: "Technology Job Simulation",
        organization: "Deloitte | Forage",
        category: "simulation",
        label: "Job Simulation",
        date: "17 November 2026",
        image: "deloitte-technology.webp",
        description:
            "Completed practical tasks focused on coding and software development."
    },

    {
        title: "Cybersecurity Analyst Job Simulation",
        organization: "TATA | Forage",
        category: "simulation",
        label: "Job Simulation",
        date: "17 November 2026",
        image: "tata-cybersecurity.webp",
        description:
            "Completed practical tasks in identity and access management, IAM strategy assessment, custom IAM solutions and platform integration."
    },

    {
        title: "Information Security Awareness",
        organization: "Cadence Design Systems",
        category: "training",
        label: "Professional Training",
        date: "2026",
        image: "cadence-security.webp",
        description:
            "Successfully completed the Cadence Information Security Awareness training course."
    },

    {
        title: "Build With Bharat 2.0",
        organization: "Codeverse | NIT Delhi",
        category: "hackathon",
        label: "National-Level Hackathon",
        date: "13–14 September 2026",
        image: "build-with-bharat.webp",
        description:
            "Participated in the PPT submission round of the Build With Bharat 2.0 national-level hackathon."
    },

    {
        title: "Critical Mass – The Ultimate AI Bot-Making Competition",
        organization: "IIT Patna",
        category: "competition",
        label: "Technical Competition",
        date: "Certificate of Participation",
        image: "critical-mass.webp",
        description:
            "Participated in the AI bot-making competition organized by the Indian Institute of Technology, Patna."
    },

    {
        title: "Hackonomics 2026",
        organization: "Hackonomics",
        category: "hackathon",
        label: "Hackathon",
        date: "September 2025 – March 2026",
        image: "hackonomics.webp",
        description:
            "Received a certificate recognizing participation in the Hackonomics 2026 hackathon."
    },

    {
        title: "ProtoRush",
        organization: "UPES ACM, ACM-W & Dell Technologies",
        category: "competition",
        label: "Technical Competition",
        date: "10 April 2025",
        image: "protorush.webp",
        description:
            "Participated in ProtoRush, organized by UPES ACM and ACM-W Student Chapters in collaboration with Dell Technologies."
    },

    {
        title: "AI Tools & Claude Workshop",
        organization: "Be10X",
        category: "training",
        label: "AI Workshop",
        date: "16 August 2026",
        image: "be10x-ai.webp",
        description:
            "Completed a workshop covering AI-assisted presentations, data analysis, coding and debugging."
    },

    {
        title: "AI Training",
        organization: "Outskill",
        category: "training",
        label: "AI Training",
        date: "Certificate of Completion",
        image: "outskill-ai.webp",
        description:
            "Successfully completed the AI Training course offered by Outskill."
    },

    {
        title: "International Astronomy & Space Olympiad 2026",
        organization: "UPES Infinity Space Club",
        category: "competition",
        label: "International Olympiad",
        date: "24–26 January 2026",
        image: "astronomy-olympiad.webp",
        description:
            "Participated in the International Astronomy & Space Olympiad 2026."
    }

];


// ==========================================
// GALLERY FUNCTIONALITY
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const grid = document.getElementById("certificate-grid");
    const search = document.getElementById("certificate-search");
    const filters = document.querySelectorAll(".certificate-filter");
    const results = document.getElementById("results-count");
    const noResults = document.getElementById("no-results");

    const modal = document.getElementById("certificate-modal");
    const closeModal = document.getElementById("close-modal");

    if (!grid) return;

    let activeCategory = "all";

    const imagePath = "./assets/certificates/";

    // Update total achievements automatically
    document.getElementById("total-count").textContent =
        achievements.length;


    // Generate certificate cards
    function renderAchievements() {

        const query = search.value.trim().toLowerCase();

        const filtered = achievements.filter(function (item) {

            const matchesCategory =
                activeCategory === "all" ||
                item.category === activeCategory;

            const searchableText = (
                item.title + " " +
                item.organization + " " +
                item.label + " " +
                item.description + " " +
                item.date
            ).toLowerCase();

            const matchesSearch =
                searchableText.includes(query);

            return matchesCategory && matchesSearch;

        });

        grid.innerHTML = "";

        results.textContent =
            "Showing " + filtered.length +
            " of " + achievements.length + " achievements";

        noResults.hidden = filtered.length !== 0;

        filtered.forEach(function (item) {

            const index = achievements.indexOf(item);

            const card = document.createElement("article");
            card.className = "certificate-card";

            card.innerHTML = `
                <button type="button"
                        class="certificate-image-button"
                        data-index="${index}"
                        aria-label="View ${item.title}">

                    <img src="${imagePath + item.image}"
                         alt="${item.title} certificate"
                         loading="lazy">

                </button>

                <div class="certificate-content">

                    <span class="certificate-category">
                        ${item.label}
                    </span>

                    <h3>${item.title}</h3>

                    <p class="certificate-organization">
                        ${item.organization}
                    </p>

                    <p class="certificate-date">
                        ${item.date}
                    </p>

                    <p class="certificate-description">
                        ${item.description}
                    </p>

                    <button type="button"
                            class="view-certificate"
                            data-index="${index}">
                        View Certificate
                        <span aria-hidden="true">↗</span>
                    </button>

                </div>
            `;

            grid.appendChild(card);

        });

    }


    // Category filters
    filters.forEach(function (button) {

        button.addEventListener("click", function () {

            activeCategory = button.dataset.filter;

            filters.forEach(function (item) {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            renderAchievements();

        });

    });


    // Live search
    search.addEventListener("input", renderAchievements);


    // Open full-screen certificate viewer
    grid.addEventListener("click", function (event) {

        const button = event.target.closest("[data-index]");

        if (!button) return;

        const item = achievements[Number(button.dataset.index)];

        if (!item) return;

        document.getElementById("modal-title").textContent =
            item.title;

        document.getElementById("modal-organization").textContent =
            item.organization + " | " + item.date;

        document.getElementById("modal-image").src =
            imagePath + item.image;

        document.getElementById("modal-image").alt =
            item.title + " certificate";

        document.getElementById("modal-description").textContent =
            item.description;

        document.getElementById("open-original").href =
            imagePath + item.image;

        modal.showModal();

    });


    // Close certificate viewer
    closeModal.addEventListener("click", function () {
        modal.close();
    });


    // Close when clicking outside the modal
    modal.addEventListener("click", function (event) {

        if (event.target !== modal) return;

        const rect = modal.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {
            modal.close();
        }

    });


    // Initial gallery rendering
    renderAchievements();

});
