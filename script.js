console.log("Portfolio website loaded successfully!");

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.1
});

sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "all 0.8s ease";
    observer.observe(section);
});

const projectData = {

portfolio: {
    title: "My Portfolio Website",
    category: "WEB DEVELOPMENT",
    description: "A personal professional portfolio developed to showcase my background, skills, experience, and accomplishments.",
    objectives: [
        "Build a professional online identity.",
        "Showcase technical skills and projects.",
        "Provide access to my professional resume."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "GitHub Pages"]
},

campaign: {
    title: "Digital Marketing Campaign",
    category: "DIGITAL MARKETING",
    description: "A marketing campaign concept designed to improve brand awareness, reach target audiences, and encourage audience engagement.",
    objectives: [
        "Identify the target audience.",
        "Develop engaging marketing content.",
        "Improve online brand visibility.",
        "Monitor campaign performance."
    ],
    technologies: ["Social Media", "Content Strategy", "Digital Marketing"]
},

plan: {
    title: "Strategic Marketing Plan",
    category: "MARKETING STRATEGY",
    description: "A strategic marketing plan focused on market research, customer understanding, competitive analysis, and business growth.",
    objectives: [
        "Conduct market research.",
        "Identify customer needs.",
        "Analyze competitors.",
        "Develop marketing strategies.",
        "Establish marketing objectives."
    ],
    technologies: ["Market Research", "SWOT Analysis", "Strategic Planning"]
}

};

function openProject(project) {

const data = projectData[project];

if (!data) return;

const details = document.getElementById("projectDetails");

details.innerHTML = `
    <span class="project-category">${data.category}</span>

    <h2>${data.title}</h2>

    <p class="modal-description">
        ${data.description}
    </p>

    <h3>Project Objectives</h3>

    <ul>
        ${data.objectives.map(item => `<li>${item}</li>`).join("")}
    </ul>

    <h3>Tools & Technologies</h3>

    <div class="technology-tags">
        ${data.technologies.map(item => `<span>${item}</span>`).join("")}
    </div>
`;

document.getElementById("projectModal").style.display = "flex";

document.body.style.overflow = "hidden";

}

function closeProject() {

document.getElementById("projectModal").style.display = "none";

document.body.style.overflow = "auto";

}

document.getElementById("projectModal").addEventListener("click", function(event) {

if (event.target === this) {
    closeProject();
}

});

document.addEventListener("keydown", function(event) {

});
