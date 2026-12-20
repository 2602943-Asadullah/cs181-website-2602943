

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
git add .
git commit -m "Improve navigation and add interactive links"
git push origin main

