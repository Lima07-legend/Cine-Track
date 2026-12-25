// ==========================================
// 1. IMPORT DATA FUNCTIONS
// ==========================================

import { movies, escapeHTML, sortMovies, matchesFilter } from "./data.js";

// ==========================================
// 2. CREATE MOVIE CARD
// ==========================================

export function createMovieCard(movie, source = "dashboard") {
  const imageHTML = movie.image
    ? `<img src="${escapeHTML(movie.image)}" alt="${escapeHTML(movie.title)} poster">`
    : "";

  const savedMovie = movies.find(function (item) {
    return Number(item.id) === Number(movie.id);
  });

  const isFavorite = savedMovie ? savedMovie.favorite : movie.favorite;

  let actionButton = "";

  if (source === "popular") {
    actionButton = savedMovie
      ? `<button class="status-btn" data-action="remove" type="button">Remove from My List</button>`
      : `<button class="status-btn to-watch-btn" data-action="add" type="button">Add to My List</button>`;
  } else if (source === "my-list") {
    actionButton = `
      <button
        class="status-btn ${movie.watched ? "watched" : "to-watch-btn"}"
        data-action="status"
        type="button"
      >
        ${movie.watched ? "Watched" : "To Watch"}
      </button>

      <button class="status-btn" data-action="remove" type="button">
        Remove from My List
      </button>
    `;
  } else {
    actionButton = `
      <button
        class="status-btn ${movie.watched ? "watched" : "to-watch-btn"}"
        data-action="status"
        type="button"
      >
        ${movie.watched ? "Watched" : "To Watch"}
      </button>
    `;
  }

  return `
    <div class="movie-card" data-id="${movie.id}">

      <div class="movie-card-top">

        <span class="rating-badge">
          ⭐ ${movie.rating}
        </span>

        ${
          source !== "popular"
            ? `
              <button
                class="favorite-btn ${isFavorite ? "active" : ""}"
                data-action="favorite"
                type="button"
                aria-label="Toggle Favorite"
              >
                ${isFavorite ? "♥️" : "♡"}
              </button>
            `
            : ""
        }

      </div>

      ${imageHTML}

      <div class="movie-info">

        <h3>${escapeHTML(movie.title)}</h3>

        <strong>⭐ ${movie.rating}/10</strong>

        <div class="movie-meta">
          <span>${escapeHTML(movie.genre)}</span>
          <span>${escapeHTML(movie.year)}</span>
        </div>

      </div>

      <div class="movie-status-actions">
        ${actionButton}
      </div>

    </div>
  `;
}

// ==========================================
// 3. DISPLAY MOVIE CARDS
// ==========================================

export function displayCards(movieArray, source = "dashboard") {
  return movieArray
    .map(function (movie) {
      return createMovieCard(movie, source);
    })
    .join("");
}

// ==========================================
// 4. DISPLAY MOVIES
// ==========================================

export function displayMovies() {
  const movieContainer = document.getElementById("movie-container");
  const myListContainer = document.getElementById("my-list-container");
  const favoritesGrid = document.getElementById("favorites-grid");
  const favoritesEmpty = document.getElementById("favorites-empty");

  const dashboardSort = document.getElementById("sort-movies");
  const myListSort = document.getElementById("sort-movie");

  const dashboardSortType = dashboardSort ? dashboardSort.value : "newest";

  const dashboardMovies = sortMovies(movies, dashboardSortType);

  const myListSortType = myListSort ? myListSort.value : "title";

  const myListMovies = sortMovies(movies, myListSortType);

  if (movieContainer) {
    movieContainer.innerHTML = displayCards(dashboardMovies, "dashboard");
  }

  if (myListContainer) {
    myListContainer.innerHTML = displayCards(myListMovies, "my-list");
  }

  if (favoritesGrid) {
    const favoriteMovies = movies.filter(function (movie) {
      return movie.favorite;
    });

    favoritesGrid.innerHTML = displayCards(favoriteMovies, "favorites");
  }

  if (favoritesEmpty) {
    favoritesEmpty.style.display = movies.some(function (movie) {
      return movie.favorite;
    })
      ? "none"
      : "block";
  }

  displayStats();
  applyMovieFilters();
}

// ==========================================
// 5. DISPLAY STATISTICS
// ==========================================

export function displayStats() {
  const statItems = document.querySelectorAll(
    ".movie-status .stat-item strong",
  );

  const totalMovies = movies.length;

  const watchedMovies = movies.filter(function (movie) {
    return movie.watched;
  }).length;

  const favoriteMovies = movies.filter(function (movie) {
    return movie.favorite;
  }).length;

  if (statItems.length >= 3) {
    statItems[0].textContent = totalMovies;
    statItems[1].textContent = watchedMovies;
    statItems[2].textContent = favoriteMovies;
  }
}

// ==========================================
// 6. APPLY MOVIE FILTERS
// ==========================================

export function applyMovieFilters() {
  const filterGroups = document.querySelectorAll(".movie-filters");

  filterGroups.forEach(function (group) {
    const activeButton = group.querySelector(".filter-btn.active");

    const selectedFilter = activeButton
      ? activeButton.textContent.trim().toLowerCase()
      : "all";

    const page = group.closest(".page");

    if (!page) return;

    const container =
      page.id === "dashboard"
        ? document.getElementById("movie-container")
        : page.id === "my-list"
          ? document.getElementById("my-list-container")
          : null;

    if (!container) return;

    const cards = container.querySelectorAll(".movie-card");

    cards.forEach(function (card) {
      const movieId = Number(card.dataset.id);

      const movie = movies.find(function (item) {
        return Number(item.id) === movieId;
      });

      if (!movie) return;

      const matchesSelectedFilter = matchesFilter(movie, selectedFilter);

      card.style.display = matchesSelectedFilter ? "" : "none";
    });
  });
}

// ==========================================
// 7. DISPLAY MOVIE DETAILS DIALOG
// ==========================================

export function showMovieDialog(movie) {
  const movieDialog = document.getElementById("movie-dialog");

  const dialogImage = document.getElementById("dialog-image");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogGenre = document.getElementById("dialog-genre");
  const dialogYear = document.getElementById("dialog-year");
  const dialogRating = document.getElementById("dialog-rating");
  const dialogDescription = document.getElementById("dialog-description");

  if (
    !movie ||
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
}

// ==========================================
// 8. DISPLAY FEATURED MOVIE
// ==========================================

export function showFeaturedMovie(movie) {
  const featuredTitle = document.getElementById("featured-title");
  const featuredDescription = document.getElementById("featured-description");
  const featuredImage = document.getElementById("featured-image");

  if (!featuredTitle || !featuredDescription || !featuredImage) {
    return;
  }

  featuredTitle.textContent = movie.title;
  featuredDescription.textContent = movie.description;
  featuredImage.src = movie.image;
  featuredImage.alt = movie.title + " Featured movie";
}
