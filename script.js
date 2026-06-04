
// Enter website from welcome screen
function enterSite() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("main-content").style.display = "block";

    // Show Intro page first
    showContent("intro");
}

function enterSite() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("main-content").style.display = "block";

    showContent("intro");
}

function showContent(id) {

    // Hide all sections
    const sections = document.querySelectorAll("section");
    sections.forEach(section => {
        section.classList.remove("active");
    });

    // Show selected section
    const selectedSection = document.getElementById(id);
    if (selectedSection) {
        selectedSection.classList.add("active");
    }

    // Active navigation button
    const buttons = document.querySelectorAll("nav button");
    buttons.forEach(button => {
        button.classList.remove("active-btn");
    });

    const activeButton = document.querySelector(
        `nav button[onclick="showContent('${id}')"]`
    );

    if (activeButton) {
        activeButton.classList.add("active-btn");
    }

    // Scroll to top smoothly
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Auto-open intro when page loads
window.addEventListener("load", () => {
    showContent("intro");
});
// Show only one section at a time
function showContent(sectionId) {

    // Get all sections
    const sections = document.querySelectorAll("section");

    // Hide all sections
    sections.forEach(section => {
        section.classList.remove("active");
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active");
    }
}

