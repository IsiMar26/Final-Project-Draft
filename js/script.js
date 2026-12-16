/* Final Project Requirement: Purposeful JavaScript Enhancement */

const button = document.querySelector("#tipBtn");

if (button) {
    button.addEventListener("click", generateTip);
}

function generateTip() {
    const tips = [
        "Use a unique password for every account.",
        "Enable multi-factor authentication.",
        "Do not click suspicious email links.",
        "Keep software updated regularly.",
        "Back up important files frequently."
    ];

    const randomTip =
        tips[Math.floor(Math.random() * tips.length)];

    document.querySelector("#tip").textContent =
        randomTip;
}

const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        document.querySelector("#formMessage").textContent =
            "Thank you! Your message has been submitted.";
    });
}
