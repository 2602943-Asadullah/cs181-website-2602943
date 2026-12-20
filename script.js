
// JavaScript for Gamers Edge

// Display current year
const currentYear = new Date().getFullYear();
document.getElementById("year").textContent = currentYear;

console.log("Welcome to Gamers Edge!");

// Navigation links
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigating to:", link.textContent);
    });
});

// Hero heading animation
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

// Game information
const games = [
    {
        name: "Adventure World",
        category: "Adventure",
        description: "Explore beautiful fantasy worlds.",
        image: "images/adventure.jpg"
    },

    {
        name: "Speed Racing",
        category: "Racing",
        description: "Experience exciting racing action.",
        image: "images/racing.png"
    },

    {
        name: "Football Challenge",
        category: "Sports",
        description: "Enjoy competitive football.",
        image: "images/sports.jpg"
    }
];

// Display games
function renderGames(gameList = games) {

    const gamesContainer =
        document.getElementById("gamesContainer");

    gamesContainer.innerHTML = "";

    gameList.forEach(function(game) {

        const gameCard = document.createElement("div");

        gameCard.classList.add("game-card");

        gameCard.innerHTML = `
            <img src="${game.image}" alt="${game.name}">
            <h3>${game.name}</h3>
            <p>${game.category}</p>
            <p>${game.description}</p>
        `;

        gamesContainer.appendChild(gameCard);

    });
}

// Initial display
function renderGames(gameList = games) {

    const gamesContainer =
        document.getElementById("gamesContainer");

    gamesContainer.innerHTML = "";

    gameList.forEach(function(game) {

        const gameCard = document.createElement("div");

        gameCard.classList.add("game-card");

        gameCard.innerHTML = `
            <img src="${game.image}" alt="${game.name}">
            <h3>${game.name}</h3>
            <p>${game.category}</p>
            <p>${game.description}</p>
        `;

        gamesContainer.appendChild(gameCard);

    });
}

renderGames();

// Search Games

const gameSearch = document.getElementById("gameSearch");

gameSearch.addEventListener("input", function() {

    const searchText = gameSearch.value.toLowerCase();

    const filteredGames = games.filter(function(game) {

        return game.name.toLowerCase().includes(searchText);

    });

    renderGames(filteredGames);

});