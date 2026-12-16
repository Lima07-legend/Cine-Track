document.addEventListener("DOMContentLoaded", function() {

// THEME TOGGLE

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

// Dark mode is the default
document.body.classList.remove("light");

if (themeToggle) {
    themeToggle.addEventListener("click", function() {
        const isLight = document.body.classList.toggle("light");
        if (themeIcon) {
                themeIcon.textContent = isLight ? "☀️" : "🌙";
            }

        });
}

// NAVIGATION

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {
        event.preventDefault();
            const href = link.getAttribute("href");
            if (!href || !href.startsWith("#")) return;

            const targetId = href.substring(1);
            const targetPage = document.getElementById(targetId);

            if (!targetPage) return;

            pages.forEach(function(page) {
                page.classList.remove("active");
            });

            navLinks.forEach(function(item) {
                item.classList.remove("active");
            });

            targetPage.classList.add("active");
            link.classList.add("active");

            window.scrollTo(0, 0);

        });

    });


// MOVIE DATA

    const movies = [
        {
            id: 1,
            title: "John Wick: Chapter 2",
            year: 2017,
            genre: "Action/ Crime",
            rating: 7.4,
            image: "assests/images/johnwick2.jpg.jpeg",
            description: "A legendary hitman is forced back into the criminal world, facing dangrous assassins and deadly chanllenges while trying to survive.",
            watched: false,
            favorite: false
        },
        {
            id: 2,
            title: "Avengers: Ages of Ultron",
            year: 2015,
            genre: "Action/ Superhero",
            rating: 7.3,
            image: "assests/images/avengers.jpg.jpeg",
            description: "The Avengers reunite to stop Ultron, an artificial intelligence created by Tony Stark that threatens the future of humanity.",
            watched: false,
            favorite: false
        },
        {
            id: 3,
            title: "6 Underground",
            year: 2019,
            genre: "Action/ Triller",
            rating: 6.1,
            image: "assests/images/6underground.jpg.jpeg",
            description: "A billionaire recruits five skilled individuals to fake their deaths and form a secret team to take down dangrous criminals and corrupt leaders.",
            watched: false,
            favorite: false
        },
        {
            id: 4,
            title: "Mission: Impossible",
            year: 1969,
            genre: "Action/ Spy",
            rating: 7.2,
            image: "assests/images/missionimposible.jpg.jpeg",
            description: "An IMF agent is framed for batrayal and must uncover the truth, expose the real traitor, and clear his name.",
            watched: false,
            favorite: false
        }
    ];



// HTML SAFETY HELPER

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function(character) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];

        });

    }



// SORT MOVIES


    function sortMovies(movieArray, sortType) {

        const sortedMovies = [...movieArray];

        if (sortType === "newest") {
            sortedMovies.sort(function(a, b) {
                return b.id - a.id;
            });
        }

        if (sortType === "year") {
            sortedMovies.sort(function(a, b) {
                return b.year - a.year;
            });
        }

        if (sortType === "name" || sortType === "title") {
            sortedMovies.sort(function(a, b) {
                return a.title.localeCompare(b.title);
            });
        }

        if (sortType === "rating") {
            sortedMovies.sort(function(a, b) {
                return b.rating - a.rating;
            });
        }

        return sortedMovies;

    }



// DISPLAY MOVIE CARDS

    const movieContainer = document.getElementById("movie-container");
    const myListContainer = document.getElementById("my-list-container");
    const favoritesGrid = document.getElementById("favorites-grid");
    const favoritesEmpty = document.getElementById("favorites-empty");

    const dashboardSort = document.getElementById("sort-movies");
    const myListSort = document.getElementById("sort-movie");


    function createMovieCard(movie) {

        const imageHTML = movie.image
            ? `<img src="${escapeHTML(movie.image)}" alt="${escapeHTML(movie.title)} poster">`
            : "";

        return `
            <div class="movie-card" data-id="${movie.id}">

                <div class="movie-card-top">

                    <span class="rating-badge">
                        ⭐ ${movie.rating}
                    </span>

                    <button
                        class="favorite-btn ${movie.favorite ? "active" : ""}"
                        data-action="favorite"
                        type="button"
                        aria-label="Toggle favorite"
                    >♥</button>

                </div>

                ${imageHTML}

                <div class="movie-info">

                    <h3>${escapeHTML(movie.title)}</h3>

                    <strong>⭐ ${movie.rating}/10</strong>

                    <div class="movie-meta">
                        <span>${escapeHTML(movie.genre)}</span>
                        <span>${escapeHTML(movie.year)}</span>
                    </div>

                    <p>${escapeHTML(movie.description)}</p>

                </div>

                <div class="movie-status-actions">

                    <button
                        class="status-btn ${movie.watched ? "watched" : "to-watch-btn"}"
                        data-action="status"
                        type="button"
                    >
                        ${movie.watched ? "Watched" : "To Watch"}
                    </button>

                </div>

            </div>
        `;

    }

// Display popular movies from TMDB
    async function loadPopularMovies() {
    const popularContainer = document.getElementById("popular-row");

    try {
        const popularMovies = await CineTrackAPI.getPopularMovies();

        popularContainer.innerHTML = popularMovies
            .map(movie => createMovieCard(movie))
            .join("");

    } catch (error) {
        console.error("Could not load popular movies:", error);

        popularContainer.innerHTML = "<p>Could not load movies. Please try again.</p>";
    }
}


    function displayMovies() {

        // Dashboard sorting
        const dashboardSortType = dashboardSort
            ? dashboardSort.value
            : "newest";

        const dashboardMovies = sortMovies(movies, dashboardSortType);

        // My List sorting
        const myListSortType = myListSort
            ? myListSort.value
            : "title";

        const myListMovies = sortMovies(movies, myListSortType);

        if (movieContainer) {
            movieContainer.innerHTML = dashboardMovies
                .map(createMovieCard)
                .join("");
        }

        if (myListContainer) {
            myListContainer.innerHTML = myListMovies
                .map(createMovieCard)
                .join("");
        }

        if (favoritesGrid) {

            const favoriteMovies = movies.filter(function(movie) {
                return movie.favorite;
            });

            favoritesGrid.innerHTML = favoriteMovies
                .map(createMovieCard)
                .join("");

        }

        if (favoritesEmpty) {

            favoritesEmpty.style.display =
                movies.some(function(movie) {
                    return movie.favorite;
                }) ? "none" : "block";

        }

        displayStats();
        applyMovieFilters();

    }


    // DASHBOARD SORT EVENT

    if (dashboardSort) {

        dashboardSort.addEventListener("change", function() {
            displayMovies();
        });

    }


    // MY LIST SORT EVENT

    if (myListSort) {

        myListSort.addEventListener("change", function() {
            displayMovies();
        });

    }



// DISPLAY STATISTICS


    function displayStats() {

        const statItems = document.querySelectorAll(
            ".movie-status .stat-item strong"
        );

        const totalMovies = movies.length;

        const watchedMovies = movies.filter(function(movie) {
            return movie.watched;
        }).length;

        const favoriteMovies = movies.filter(function(movie) {
            return movie.favorite;
        }).length;

        if (statItems.length >= 3) {

            statItems[0].textContent = totalMovies;
            statItems[1].textContent = watchedMovies;
            statItems[2].textContent = favoriteMovies;

        }

    }


    
// FAVORITE AND WATCH STATUS


    document.addEventListener("click", function(event) {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const card = button.closest(".movie-card");

        if (!card) return;

        const movieId = Number(card.dataset.id);

        const movie = movies.find(function(item) {
            return item.id === movieId;
        });

        if (!movie) return;

        if (button.dataset.action === "favorite") {
            movie.favorite = !movie.favorite;
        }

        if (button.dataset.action === "status") {
            movie.watched = !movie.watched;
        }

        displayMovies();

    });


    // ==========================================
    // SEARCH MOVIES
    // ==========================================

    const searchInput = document.getElementById("movie-search");

    function searchMovies(searchValue) {

        return movies.filter(function(movie) {

            return movie.title
                .toLowerCase()
                .includes(searchValue);

        });

    }



// FILTER MOVIES


    const filterGroups = document.querySelectorAll(".movie-filters");

    function matchesFilter(movie, filter) {

        if (filter === "watched") {
            return movie.watched;
        }

        if (filter === "to watch") {
            return !movie.watched;
        }

        if (filter === "favorites") {
            return movie.favorite;
        }

        return true;

    }


    function applyMovieFilters() {

        const searchValue = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const searchedMovies = searchMovies(searchValue);

        filterGroups.forEach(function(group) {

            const activeButton = group.querySelector(".filter-btn.active");

            const selectedFilter = activeButton
                ? activeButton.textContent.trim().toLowerCase()
                : "all";

            const page = group.closest(".page");

            if (!page) return;

            const container = page.id === "dashboard"
                ? movieContainer
                : page.id === "my-list"
                    ? myListContainer
                    : null;

            if (!container) return;

            const cards = container.querySelectorAll(".movie-card");

            cards.forEach(function(card) {

                const movieId = Number(card.dataset.id);

                const movie = movies.find(function(item) {
                    return item.id === movieId;
                });

                if (!movie) return;

                const matchesSearch = searchedMovies.includes(movie);

                const matchesSelectedFilter =
                    matchesFilter(movie, selectedFilter);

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


    if (searchInput) {

        searchInput.addEventListener("input", function() {
            applyMovieFilters();
        });

    }



// ADD NEW MOVIES
    

    const movieForm = document.getElementById("movie-form");

    if (movieForm) {

        movieForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const title = document.getElementById("movie-title").value.trim();

            const year = Number(document.getElementById("movie-year").value);

            const genre = document.getElementById("movie-genre").value.trim();

            const ratingInput = document.getElementById("movie-rating").value;

            const description =
                document.getElementById("movie-description").value.trim();

            const imageInput = document.getElementById("movie-image");

            const imageFile = imageInput ? imageInput.files[0] : null;

            if (!title || !genre || !year) {
                alert("Please enter the movie title, year, and genre.");
                return;
            }

            if (year < 1888 || year > 2100) {
                alert("Please enter a valid release year.");
                return;
            }

            const rating = ratingInput === ""
                ? 0
                : Number(ratingInput);

            if (!Number.isFinite(rating) || rating < 0 || rating > 10) {
                alert("Please enter a rating between 0 and 10.");
                return;
            }

            if (imageFile && !imageFile.type.startsWith("image/")) {
                alert("Please select a valid image file.");
                return;
            }

            const image = imageFile
                ? URL.createObjectURL(imageFile)
                : "";

            const newMovie = {
                id: Date.now(),
                title: title,
                year: year,
                genre: genre,
                rating: rating,
                image: image,
                description: description,
                watched: false,
                favorite: false
            };

            movies.push(newMovie);

            movieForm.reset();

            displayMovies();

            alert("Movie added successfully!");

        });

    }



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

 

// MOVIE DETAILS DIALOG


    const movieDialog = document.getElementById("movie-dialog");
    const closeDialogButton = document.getElementById("close-dialog");

    const dialogImage = document.getElementById("dialog-image");
    const dialogTitle = document.getElementById("dialog-title");
    const dialogGenre = document.getElementById("dialog-genre");
    const dialogYear = document.getElementById("dialog-year");
    const dialogRating = document.getElementById("dialog-rating");
    const dialogDescription = document.getElementById("dialog-description");



    document.addEventListener("click", function(event) {

        const card = event.target.closest(".movie-card");

        if (!card) return;

        if (event.target.closest("[data-action]")) return;

        if (
            !movieDialog ||
            !dialogImage ||
            !dialogTitle ||
            !dialogGenre ||
            !dialogYear ||
            !dialogRating ||
            !dialogDescription
        ) {
            return;
        }

        const movieId = Number(card.dataset.id);

        const movie = movies.find(function(item) {
            return item.id === movieId;
        });

        if (!movie) return;

        dialogImage.src = movie.image || "";
        dialogImage.alt = movie.title + " poster";
        dialogImage.hidden = !movie.image;

        dialogTitle.textContent = movie.title;
        dialogGenre.textContent = movie.genre;
        dialogYear.textContent = movie.year;
        dialogRating.textContent = movie.rating + "/10";

        dialogDescription.textContent =
            movie.description || "No description available.";

        if (typeof movieDialog.showModal === "function") {
            movieDialog.showModal();
        }

    });




    if (closeDialogButton && movieDialog) {

        closeDialogButton.addEventListener("click", function(event) {

            event.preventDefault();
            movieDialog.close();

        });

        movieDialog.addEventListener("click", function(event) {

            if (event.target === movieDialog) {
                movieDialog.close();
            }

        });

    }


// FEATURED MOVIE SLIDER

const featuredTitle = document.getElementById("featured-title");
const featuredDescription = document.getElementById("featured-description");
const featuredImage = document.getElementById("featured-image");

console.log(featuredTitle);
console.log(featuredDescription);
console.log(featuredImage);

const featuredMovies = [
    {
        title: "Red Notice",
        description: "A new threat emerges in the world of international crime.",
        image: "assests/images/rednotice.jpg.jpeg"
    },
    {
        title: "Hope",
        description: "A dertermind young woman faces life's challenges while holding on to hope for a brighter future.",
        image: "assests/images/hope.jpg.jpeg"
    },
    {
        title: "Nobody",
        description: "An underestimated family man reveals his hidden past when he is pushed into a dangerous confrontation.",
        image: "assests/images/nobody.jpg.jpeg"
    }
];

let currentIndex = 0;

function showFeaturedMovie() {

    const movie = featuredMovies[currentIndex];

    featuredTitle.textContent = movie.title;
    featuredDescription.textContent = movie.description;
    featuredImage.src = movie.image;
    featuredImage.alt = movie.title + " Featured movie";

}

// Display first movie
if (featuredTitle && featuredDescription && featuredImage) {

    showFeaturedMovie();

    setInterval(function() {

        currentIndex = (currentIndex + 1) % featuredMovies.length;

        showFeaturedMovie();

    }, 5000);

}
console.log("Featured slider is running!");


// INITIAL DISPLAY


    displayMovies();
    loadPopularMovies();

});
