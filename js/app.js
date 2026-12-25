// ==========================================
// 1. IMPORT MODULES
// ==========================================

import { getPopularMovies, searchTMDBMovies } from "./api1.js";

import {
  movies,
  popularMoviesData,
  searchResultsData,
  setPopularMoviesData,
  setSearchResultsData,
  getNextId,
  addMovie,
  removeMovie,
  toggleFavorite,
  toggleWatch,
} from "./data.js";

import {
  displayCards,
  displayMovies,
  applyMovieFilters,
  showMovieDialog,
  showFeaturedMovie,
} from "./render.js";

// ==========================================
// 2. INITIALIZE APPLICATION
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  // ==========================================
  // 3. THEME TOGGLE
  // ==========================================

  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  document.body.classList.remove("light");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const isLight = document.body.classList.toggle("light");

      if (themeIcon) {
        themeIcon.textContent = isLight ? "☀️" : "🌙";
      }
    });
  }

  // ==========================================
  // 4. NAVIGATION
  // ==========================================

  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      const href = link.getAttribute("href");

      if (!href || !href.startsWith("#")) return;

      const targetId = href.substring(1);
      const targetPage = document.getElementById(targetId);

      if (!targetPage) return;

      pages.forEach(function (page) {
        page.classList.remove("active");
      });

      navLinks.forEach(function (item) {
        item.classList.remove("active");
      });

      targetPage.classList.add("active");
      link.classList.add("active");

      window.scrollTo(0, 0);
    });
  });

  // ==========================================
  // 5. DOM ELEMENTS
  // ==========================================

  const movieContainer = document.getElementById("movie-container");
  const popularContainer = document.getElementById("popular-row");

  const searchInput = document.getElementById("movie-search");

  const dashboardSort = document.getElementById("sort-movies");
  const myListSort = document.getElementById("sort-movie");

  // ==========================================
  // 6. LOAD POPULAR MOVIES
  // ==========================================

  async function loadPopularMovies() {
    if (!popularContainer) return;

    try {
      const results = await getPopularMovies();

      if (searchInput && searchInput.value.trim()) return;

      setPopularMoviesData(results);

      popularContainer.innerHTML = displayCards(results, "popular");
    } catch (error) {
      console.error("Could not load movies:", error);

      if (!searchInput || !searchInput.value.trim()) {
        popularContainer.innerHTML =
          "<p>Could not load movies. Please try again.</p>";
      }
    }
  }

  // ==========================================
  // 7. SEARCH MOVIES
  // ==========================================

  const popularSection = popularContainer
    ? popularContainer.closest(".popular-movies")
    : null;

  const popularHeading = popularSection
    ? popularSection.querySelector(".section-header h2")
    : null;

  const popularDescription = popularSection
    ? popularSection.querySelector(".section-header p")
    : null;

  let searchTimeout;
  let searchRequestId = 0;

  async function performMovieSearch(searchValue) {
    const requestId = ++searchRequestId;

    if (!searchValue.trim()) {
      setSearchResultsData([]);

      if (popularHeading) {
        popularHeading.textContent = "Popular Movies";
      }

      if (popularDescription) {
        popularDescription.textContent = "Discover what is popular on TMDB";
      }

      loadPopularMovies();
      return;
    }

    if (!popularContainer) return;

    if (popularHeading) {
      popularHeading.textContent = "Search Results";
    }

    if (popularDescription) {
      popularDescription.textContent = "Movies matching your search";
    }

    popularContainer.innerHTML = "<p>Searching movies...</p>";

    try {
      const results = await searchTMDBMovies(searchValue);

      if (requestId !== searchRequestId) return;

      setSearchResultsData(results);

      if (results.length === 0) {
        popularContainer.innerHTML =
          "<p>No movies found. Try another title.</p>";

        return;
      }

      popularContainer.innerHTML = displayCards(results, "popular");
    } catch (error) {
      if (requestId !== searchRequestId) return;

      console.error("Movie search failed:", error);

      popularContainer.innerHTML =
        "<p>Could not search movies. Please try again.</p>";
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      clearTimeout(searchTimeout);

      searchTimeout = setTimeout(function () {
        performMovieSearch(searchInput.value.trim());
      }, 500);
    });
  }

  // ==========================================
  // 8. SORTING EVENTS
  // ==========================================

  if (dashboardSort) {
    dashboardSort.addEventListener("change", function () {
      displayMovies();
    });
  }

  if (myListSort) {
    myListSort.addEventListener("change", function () {
      displayMovies();
    });
  }

  // ==========================================
  // 9. FILTER BUTTON EVENTS
  // ==========================================

  const filterGroups = document.querySelectorAll(".movie-filters");

  filterGroups.forEach(function (group) {
    const buttons = group.querySelectorAll(".filter-btn");

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        buttons.forEach(function (item) {
          item.classList.remove("active");
        });

        button.classList.add("active");

        applyMovieFilters();
      });
    });
  });

  // ==========================================
  // 10. MOVIE ACTIONS
  // ==========================================

  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const card = button.closest(".movie-card");

    if (!card) return;

    const movieId = Number(card.dataset.id);

    const movie = movies.find(function (item) {
      return Number(item.id) === movieId;
    });

    // ADD MOVIE

    if (button.dataset.action === "add") {
      const popularMovie = [...popularMoviesData, ...searchResultsData].find(
        function (item) {
          return Number(item.id) === movieId;
        },
      );

      if (!popularMovie || movie) return;

      const newMovie = {
        ...popularMovie,
        watched: false,
        favorite: false,
      };

      addMovie(newMovie);

      displayMovies();

      refreshPopularMovies();

      return;
    }

    // REMOVE MOVIE

    if (button.dataset.action === "remove") {
      if (!movie) return;

      removeMovie(movieId);

      displayMovies();

      refreshPopularMovies();

      return;
    }

    if (!movie) return;

    // FAVORITE

    if (button.dataset.action === "favorite") {
      toggleFavorite(movieId);
    }

    // WATCH STATUS

    if (button.dataset.action === "status") {
      toggleWatch(movieId);
    }

    displayMovies();
  });

  function refreshPopularMovies() {
    if (searchInput && searchInput.value.trim()) {
      performMovieSearch(searchInput.value.trim());
    } else {
      loadPopularMovies();
    }
  }

  // ==========================================
  // 11. ADD NEW MOVIES
  // ==========================================

  const movieForm = document.getElementById("movie-form");

  if (movieForm) {
    movieForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const title = document.getElementById("movie-title").value.trim();

      const year = Number(document.getElementById("movie-year").value);

      const genre = document.getElementById("movie-genre").value.trim();

      const ratingInput = document.getElementById("movie-rating").value;

      const description = document
        .getElementById("movie-description")
        .value.trim();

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

      const rating = ratingInput === "" ? 0 : Number(ratingInput);

      if (!Number.isFinite(rating) || rating < 0 || rating > 10) {
        alert("Please enter a rating between 0 and 10.");
        return;
      }

      if (imageFile && !imageFile.type.startsWith("image/")) {
        alert("Please select a valid image file.");
        return;
      }

      const image = imageFile ? URL.createObjectURL(imageFile) : "";

      const newMovie = {
        id: getNextId(),
        title: title,
        year: year,
        genre: genre,
        rating: rating,
        image: image,
        description: description,
        watched: false,
        favorite: false,
      };

      addMovie(newMovie);

      movieForm.reset();

      displayMovies();

      alert("Movie added successfully!");
    });
  }

  // ==========================================
  // 12. PROFILE DROPDOWN
  // ==========================================

  const profileBtn = document.getElementById("profile-btn");
  const profilePanel = document.getElementById("profile-panel");
  const closeProfile = document.getElementById("close-profile");

  if (profileBtn && profilePanel) {
    profileBtn.addEventListener("click", function () {
      profilePanel.classList.toggle("active");
    });
  }

  if (closeProfile && profilePanel) {
    closeProfile.addEventListener("click", function () {
      profilePanel.classList.remove("active");
    });
  }

  document.addEventListener("click", function (event) {
    if (
      profilePanel &&
      profileBtn &&
      !profilePanel.contains(event.target) &&
      !profileBtn.contains(event.target)
    ) {
      profilePanel.classList.remove("active");
    }
  });

  // ==========================================
  // 13. EDIT PROFILE
  // ==========================================

  const editProfileButton = document.getElementById("edit-profile");
  const editProfileForm = document.getElementById("edit-profile-form");
  const cancelEditButton = document.getElementById("cancel-edit");

  const profileName = document.getElementById("profile-name");
  const profileUsername = document.getElementById("profile-username");
  const profileEmail = document.getElementById("profile-email");

  const editName = document.getElementById("edit-name");
  const editUsername = document.getElementById("edit-username");
  const editEmail = document.getElementById("edit-email");

  if (editProfileButton && editProfileForm) {
    editProfileButton.addEventListener("click", function () {
      if (editName) editName.value = profileName.textContent;
      if (editUsername) editUsername.value = profileUsername.textContent;
      if (editEmail) editEmail.value = profileEmail.textContent;

      editProfileForm.hidden = false;
      editProfileButton.hidden = true;
    });
  }

  if (editProfileForm) {
    editProfileForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (profileName && editName) {
        profileName.textContent = editName.value.trim();
      }

      if (profileUsername && editUsername) {
        profileUsername.textContent = editUsername.value.trim();
      }

      if (profileEmail && editEmail) {
        profileEmail.textContent = editEmail.value.trim();
      }

      editProfileForm.hidden = true;
      editProfileButton.hidden = false;
    });
  }

  if (cancelEditButton) {
    cancelEditButton.addEventListener("click", function () {
      if (editProfileForm) editProfileForm.hidden = true;
      if (editProfileButton) editProfileButton.hidden = false;
    });
  }

  // ==========================================
  // 14. MOVIE DETAILS DIALOG
  // ==========================================

  const movieDialog = document.getElementById("movie-dialog");
  const closeDialogButton = document.getElementById("close-dialog");

  document.addEventListener("click", function (event) {
    const card = event.target.closest(".movie-card");

    if (!card) return;

    if (event.target.closest("[data-action]")) return;

    const movieId = Number(card.dataset.id);

    const movie =
      movies.find(function (item) {
        return Number(item.id) === movieId;
      }) ||
      popularMoviesData.find(function (item) {
        return Number(item.id) === movieId;
      }) ||
      searchResultsData.find(function (item) {
        return Number(item.id) === movieId;
      });

    if (!movie) return;

    showMovieDialog(movie);
  });

  if (closeDialogButton && movieDialog) {
    closeDialogButton.addEventListener("click", function (event) {
      event.preventDefault();
      movieDialog.close();
    });

    movieDialog.addEventListener("click", function (event) {
      if (event.target === movieDialog) {
        movieDialog.close();
      }
    });
  }

  // ==========================================
  // 15. FEATURED MOVIE SLIDER
  // ==========================================

  const featuredMovies = [
    {
      title: "Red Notice",
      description: "A new threat emerges in the world of international crime.",
      image: "assests/images/rednotice.jpg.jpeg",
    },
    {
      title: "Hope",
      description:
        "A determined young woman faces life's challenges while holding on to hope for a brighter future.",
      image: "assests/images/hope.jpg.jpeg",
    },
    {
      title: "Nobody",
      description:
        "An underestimated family man reveals his hidden past when he is pushed into a dangerous confrontation.",
      image: "assests/images/nobody.jpg.jpeg",
    },
  ];

  let currentIndex = 0;

  if (
    document.getElementById("featured-title") &&
    document.getElementById("featured-description") &&
    document.getElementById("featured-image")
  ) {
    showFeaturedMovie(featuredMovies[currentIndex]);

    setInterval(function () {
      currentIndex = (currentIndex + 1) % featuredMovies.length;

      showFeaturedMovie(featuredMovies[currentIndex]);
    }, 5000);
  }

  // ==========================================
  // 16. INITIAL DISPLAY
  // ==========================================

  displayMovies();
  loadPopularMovies();
  lucide.createIcons();
});
