document.addEventListener("DOMContentLoaded", function() {

    // THEME TOGGLE
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");

    if (themeToggle) {
        themeToggle.addEventListener("click", function() {
            document.body.classList.toggle("dark");
            if (themeIcon) {
                if (document.body.classList.contains("dark")) {
                    themeIcon.textContent = "🌙";
                } else {
                    themeIcon.textContent = "☀️";
                }
            }

        });
    }


    // NAVIGATION BAR
    const navLinks = document.querySelectorAll(".nav-link");
    const pages = document.querySelectorAll(".page");

    navLinks.forEach(function(link) {
        link.addEventListener("click", function(event) {
            event.preventDefault();
            const targetId = link.getAttribute("href").substring(1);
            const targetPage = document.getElementById(targetId);
            if (!targetPage) {
                console.error("Page not found:", targetId);
                return;
            }
            pages.forEach(function(page) {
                page.classList.remove("active");
            });

            navLinks.forEach(function(navLink) {
                navLink.classList.remove("active");
            });

            targetPage.classList.add("active");
            link.classList.add("active");
            window.scrollTo(0, 0);

        });

    });

});

// TOGGLE WATCHED AND TO WATCH

const statusButtons = document.querySelectorAll(".status-btn");
statusButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const isWatched = button.classList.contains("watched");

        if (isWatched) {
            button.textContent = "To Watch";
            button.classList.remove("watched");
            button.classList.add("to-watch-btn");
        } else {
            button.textContent = "Watched";
            button.classList.remove("to-watch-btn");
            button.classList.add("watched");

        }
        displayStats();

    });

});

// DISPLAY MOVIE CARDS

const movies = [
    {
        title: "Inception",
        year: 2010,
        genre: "Sci-Fi",
        rating: 8.8,
        image: "assests/inception.jpg"
    },
    {
        title: "Interstellar",
        year: 2014,
        genre: "Sci-Fi",
        rating: 8.7,
        image: "assests/interstellar.jpg"
    },
    {
        title: "The Dark Knight",
        year: 2008,
        genre: "Action",
        rating: 9.0,
        image: "assests/batman.jpg"
    },
    {
        title: "Wednesday",
        year: 2022,
        genre: "Mystery",
        rating: 8.0,
        image: "assests/wednesday.jpg"
    }
];

const movieContainer = document.getElementById("movie-container");
function displayMovies() {
    if (!movieContainer) return;
    movieContainer.innerHTML = "";
    movies.forEach(function(movie) {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");
        movieCard.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">

            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>Year: ${movie.year}</p>
                <p>Genre: ${movie.genre}</p>
                <p>Rating: ${movie.rating}</p>
            </div>
        `;

        movieContainer.appendChild(movieCard);

    });

}

displayMovies();

// DISPLAY STATS

function displayStats() {
    const statItems = document.querySelectorAll(
        ".movie-status .stat-item strong"
    );
    const allMovies = document.querySelectorAll(".movie-card");
    const watched = document.querySelectorAll(
        ".movie-card .status-btn.watched"
    );
    const favorites = document.querySelectorAll(
        ".movie-card .favorite-btn.active"
    );
    if (statItems.length >= 3) {
        statItems[0].textContent = allMovies.length;
        statItems[1].textContent = watched.length;
        statItems[2].textContent = favorites.length;

    }

}
displayStats();

// SEARCH MOVIES

const searchInput = document.getElementById("movie-search");
const movieCards = document.querySelectorAll(
    "#dashboard .my-list .movie-card"
);
if (searchInput) {
    searchInput.addEventListener("input", function() {
        const searchValue = searchInput.value.toLowerCase().trim();
        movieCards.forEach(function(card) {
            const titleElement = card.querySelector("h3");
            if (titleElement) {
                const movieTitle = titleElement.textContent.toLowerCase();
                if (movieTitle.includes(searchValue)) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }

            }

        });

    });

}

// CONNECT MOVIE FILTERS

const filterGroups = document.querySelectorAll(".movie-filters");
const dashboardCards = document.querySelectorAll(
    "#dashboard .my-list .movie-card"
);
const myListCards = document.querySelectorAll(
    "#my-list .movie-card"
);

function getDashboardCard(title) {
    return Array.from(dashboardCards).find(function(card) {
        const heading = card.querySelector("h3");
        return heading &&
            heading.textContent.trim().toLowerCase() === title;

    });

}
function matchesFilter(card, filter) {
    const heading = card.querySelector("h3");
    if (!heading) return false;
    const title = heading.textContent.trim().toLowerCase();
    const dashboardCard = getDashboardCard(title);
    if (!dashboardCard) return filter === "all";
    const statusButton = dashboardCard.querySelector(".status-btn");
    const favoriteButton = dashboardCard.querySelector(".favorite-btn");
    const isWatched = statusButton &&
        statusButton.classList.contains("watched");
    const isFavorite = favoriteButton &&
        favoriteButton.classList.contains("active");
    if (filter === "watched") {
        return isWatched;
    }
    if (filter === "to watch") {
        return !isWatched;
    }
    if (filter === "favorites") {
        return isFavorite;
    }
    return true;
}

function applyMovieFilters() {
    filterGroups.forEach(function(group) {
        const activeButton = group.querySelector(".filter-btn.active");
        const selectedFilter = activeButton
            ? activeButton.textContent.trim().toLowerCase()
            : "all";
        const page = group.closest(".page");
        if (!page) return;
        let cards;
        if (page.id === "dashboard") {
            cards = dashboardCards;
        } else if (page.id === "my-list") {
            cards = myListCards;
        } else {
            return;
        }
        const searchValue = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        cards.forEach(function(card) {
            const heading = card.querySelector("h3");
            const matchesSearch = heading &&
                heading.textContent.toLowerCase().includes(searchValue);
            const matchesSelectedFilter = matchesFilter(
                card,
                selectedFilter
            );

            card.style.display =
                matchesSearch && matchesSelectedFilter ? "" : "none";

        });

    });
}

filterGroups.forEach(function(group) {
    const buttons = group.querySelectorAll(".filter-btn");
    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            buttons.forEach(function(item) {
                item.classList.remove("active");
            });
            button.classList.add("active");

            applyMovieFilters();

        });

    });

});

document.querySelectorAll(
    "#dashboard .my-list .favorite-btn"
).forEach(function(button) {
    button.addEventListener("click", function() {
        button.classList.toggle("active");
        displayStats();
        applyMovieFilters();

    });

});

document.querySelectorAll(
    "#dashboard .my-list .status-btn"
).forEach(function(button) {
    button.addEventListener("click", function() {
        applyMovieFilters();
    });

});

if (searchInput) {
    searchInput.addEventListener("input", function() {
        applyMovieFilters();
    });

}
applyMovieFilters();

// PROFILE DROPDOWN

const profileBtn = document.getElementById("profile-btn");
const profilePanel = document.getElementById("profile-panel");
const closeProfile = document.getElementById("close-profile");

if (profileBtn && profilePanel) {

    profileBtn.addEventListener("click", function() {
        profilePanel.classList.toggle("active");
    });

}

if (closeProfile && profilePanel) {

    closeProfile.addEventListener("click", function() {
        profilePanel.classList.remove("active");
    });

}

document.addEventListener("click", function(event) {

    if (
        profilePanel &&
        profileBtn &&
        !profilePanel.contains(event.target) &&
        !profileBtn.contains(event.target)
    ) {
        profilePanel.classList.remove("active");
    }

});

 