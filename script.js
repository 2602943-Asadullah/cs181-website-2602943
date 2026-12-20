

// JavaScript for Gamers Edge

const currentYear = new Date().getFullYear();

document.getElementById("year").textContent = currentYear;

console.log("Welcome to Gamers Edge!");

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigating to:", link.textContent);
    });
});

const heroHeading = document.querySelector(".hero h1");

const heroMessages = [
    "LEVEL UP YOUR GAMING",
    "DISCOVER NEW ADVENTURES",
    "EXPLORE THE GAMING WORLD"
];

let messageIndex = 0;

function changeHeroMessage() {
    messageIndex++;

    if (messageIndex >= heroMessages.length) {
        messageIndex = 0;
    }

    heroHeading.innerHTML = heroMessages[messageIndex]
        .replace("GAMING", "<span>GAMING</span>");
}

setInterval(changeHeroMessage, 5000);
