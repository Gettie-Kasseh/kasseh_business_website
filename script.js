
// Welcome message
function welcomeMessage() {
    alert("Welcome to our Business Website!");
}

// Contact button
function contactUs() {
    alert("Thank you for your interest! Contact us for more information.");
}

// Display current year
document.addEventListener("DOMContentLoaded", function() {
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
