document.addEventListener("DOMContentLoaded", function () {
  // THEME TOGGLE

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

  // NAVIGATION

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

  // MOVIE DATA

  const movies = [
    {
      id: 1,
      title: "John Wick: Chapter 2",
      year: 2017,
      genre: "Action/ Crime",
      rating: 7.4,
      image: "assests/images/johnwick2.jpg.jpeg",
      description:
        "A legendary hitman is forced back into the criminal world, facing dangerous assassins and deadly challenges while trying to survive.",
      watched: false,
      favorite: false,
    },
    {
      id: 2,
      title: "Avengers: Ages of Ultron",
      year: 2015,
      genre: "Action/ Superhero",
      rating: 7.3,
      image: "assests/images/avengers.jpg.jpeg",
      description:
        "The Avengers reunite to stop Ultron, an artificial intelligence created by Tony Stark that threatens the future of humanity.",
      watched: false,
      favorite: false,
    },
    {
      id: 3,
      title: "6 Underground",
      year: 2019,
      genre: "Action/ Thriller",
      rating: 6.1,
      image: "assests/images/6underground.jpg.jpeg",
      description:
        "A billionaire recruits five skilled individuals to fake their deaths and form a secret team to take down dangerous criminals and corrupt leaders.",
      watched: false,
      favorite: false,
    },
    {
      id: 4,
      title: "Mission: Impossible",
      year: 1969,
      genre: "Action/ Spy",
      rating: 7.2,
      image: "assests/images/missionimposible.jpg.jpeg",
      description:
        "An IMF agent is framed for betrayal and must uncover the truth, expose the real traitor, and clear his name.",
      watched: false,
      favorite: false,
    },
  ];

  // HTML SAFETY HELPER

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };

      return entities[character];
    });
  }

  // SORT MOVIES

  function sortMovies(movieArray, sortType) {
    const sortedMovies = [...movieArray];

    if (sortType === "newest") {
      sortedMovies.sort(function (a, b) {
        return b.id - a.id;
      });
    }

    if (sortType === "year") {
      sortedMovies.sort(function (a, b) {
        return b.year - a.year;
      });
    }

    if (sortType === "name" || sortType === "title") {
      sortedMovies.sort(function (a, b) {
        return a.title.localeCompare(b.title);
      });
    }

    if (sortType === "rating") {
      sortedMovies.sort(function (a, b) {
        return b.rating - a.rating;
      });
    }

    return sortedMovies;
  }

  // DOM ELEMENTS

  const movieContainer = document.getElementById("movie-container");
  const myListContainer = document.getElementById("my-list-container");
  const favoritesGrid = document.getElementById("favorites-grid");
  const favoritesEmpty = document.getElementById("favorites-empty");

  const dashboardSort = document.getElementById("sort-movies");
  const myListSort = document.getElementById("sort-movie");

  const searchInput = document.getElementById("movie-search");
  const popularContainer = document.getElementById("popular-row");

  // POPULAR MOVIES AND SEARCH DATA

  let popularMoviesData = [];
  let searchResultsData = [];

  let searchTimeout;
  let searchRequestId = 0;

  // CREATE MOVIE CARD

  function createMovieCard(movie, source = "dashboard") {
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

  function displayCards(movieArray, source = "dashboard") {
      return movieArray
        .map(function (movie) {
          return createMovieCard(movie, source);
        })
        .join("");
    }


  // LOAD POPULAR MOVIES FROM TMDB

  async function loadPopularMovies() {
    if (!popularContainer) return;

    try {
      const results = await CineTrackAPI.getPopularMovies();

      // Do not overwrite an active search
      if (searchInput && searchInput.value.trim()) return;

      popularMoviesData = results;

      popularContainer.innerHTML = displayCards(popularMoviesData, "popular");
    } catch (error) {
      console.error("Could not load movies:", error);

      if (!searchInput || !searchInput.value.trim()) {
        popularContainer.innerHTML =
          "<p>Could not load movies. Please try again.</p>";
      }
    }
  }

  // DASHBOARD SEARCH ELEMENTS

  const popularSection = popularContainer
    ? popularContainer.closest(".popular-movies")
    : null;

  const popularHeading = popularSection
    ? popularSection.querySelector(".section-header h2")
    : null;

  const popularDescription = popularSection
    ? popularSection.querySelector(".section-header p")
    : null;

  // SEARCH MOVIES FROM TMDB

  async function performMovieSearch(searchValue) {
    const requestId = ++searchRequestId;

    if (!searchValue.trim()) {
      searchResultsData = [];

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
      const results = await CineTrackAPI.searchTMDBMovies(searchValue);

      if (requestId !== searchRequestId) return;

      searchResultsData = results;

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

  // SEARCH INPUT EVENT

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      clearTimeout(searchTimeout);

      searchTimeout = setTimeout(function () {
        performMovieSearch(searchInput.value.trim());
      }, 500);
    });
  }

  // DISPLAY MOVIES

  function displayMovies() {
    const dashboardSortType = dashboardSort ? dashboardSort.value : "newest";

    const dashboardMovies = sortMovies(movies, dashboardSortType);

    const myListSortType = myListSort ? myListSort.value : "title";

    const myListMovies = sortMovies(movies, myListSortType);

    if (movieContainer) {
      movieContainer.innerHTML = dashboardMovies
        .map(function (movie) {
          return createMovieCard(movie, "dashboard");
        })
        .join("");
    }

    if (myListContainer) {
      myListContainer.innerHTML = myListMovies
        .map(function (movie) {
          return createMovieCard(movie, "my-list");
        })
        .join("");
    }

    if (favoritesGrid) {
      const favoriteMovies = movies.filter(function (movie) {
        return movie.favorite;
      });

      favoritesGrid.innerHTML = favoriteMovies
        .map(function (movie) {
          return createMovieCard(movie, "favorites");
        })
        .join("");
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

  // DASHBOARD SORT EVENT

  if (dashboardSort) {
    dashboardSort.addEventListener("change", function () {
      displayMovies();
    });
  }

  // MY LIST SORT EVENT

  if (myListSort) {
    myListSort.addEventListener("change", function () {
      displayMovies();
    });
  }

  // DISPLAY STATISTICS

  function displayStats() {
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

  // ADD, REMOVE, FAVORITE AND WATCH STATUS

  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const card = button.closest(".movie-card");

    if (!card) return;

    const movieId = Number(card.dataset.id);

    const movie = movies.find(function (item) {
      return Number(item.id) === movieId;
    });

    // ADD MOVIE TO MY LIST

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

      movies.push(newMovie);

      displayMovies();

      if (searchInput && searchInput.value.trim()) {
        performMovieSearch(searchInput.value.trim());
      } else {
        loadPopularMovies();
      }

      return;
    }

    // REMOVE MOVIE FROM MY LIST

    if (button.dataset.action === "remove") {
      if (!movie) return;

      const movieIndex = movies.findIndex(function (item) {
        return Number(item.id) === movieId;
      });

      if (movieIndex !== -1) {
        movies.splice(movieIndex, 1);
      }

      displayMovies();

      if (searchInput && searchInput.value.trim()) {
        performMovieSearch(searchInput.value.trim());
      } else {
        loadPopularMovies();
      }

      return;
    }

    if (!movie) return;

    // FAVORITE

    if (button.dataset.action === "favorite") {
      movie.favorite = !movie.favorite;
    }

    // WATCH STATUS

    if (button.dataset.action === "status") {
      movie.watched = !movie.watched;
    }

    displayMovies();
  });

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
    filterGroups.forEach(function (group) {
      const activeButton = group.querySelector(".filter-btn.active");

      const selectedFilter = activeButton
        ? activeButton.textContent.trim().toLowerCase()
        : "all";

      const page = group.closest(".page");

      if (!page) return;

      const container =
        page.id === "dashboard"
          ? movieContainer
          : page.id === "my-list"
            ? myListContainer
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

  // FILTER BUTTON EVENTS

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

  // ADD NEW MOVIES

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
        id: Date.now(),
        title: title,
        year: year,
        genre: genre,
        rating: rating,
        image: image,
        description: description,
        watched: false,
        favorite: false,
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

  // EDIT PROFILE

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

  // MOVIE DETAILS DIALOG

  const movieDialog = document.getElementById("movie-dialog");
  const closeDialogButton = document.getElementById("close-dialog");

  const dialogImage = document.getElementById("dialog-image");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogGenre = document.getElementById("dialog-genre");
  const dialogYear = document.getElementById("dialog-year");
  const dialogRating = document.getElementById("dialog-rating");
  const dialogDescription = document.getElementById("dialog-description");

  document.addEventListener("click", function (event) {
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

  // FEATURED MOVIE SLIDER

  const featuredTitle = document.getElementById("featured-title");
  const featuredDescription = document.getElementById("featured-description");
  const featuredImage = document.getElementById("featured-image");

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

  function showFeaturedMovie() {
    const movie = featuredMovies[currentIndex];

    featuredTitle.textContent = movie.title;
    featuredDescription.textContent = movie.description;
    featuredImage.src = movie.image;
    featuredImage.alt = movie.title + " Featured movie";
  }

  if (featuredTitle && featuredDescription && featuredImage) {
    showFeaturedMovie();

    setInterval(function () {
      currentIndex = (currentIndex + 1) % featuredMovies.length;

      showFeaturedMovie();
    }, 5000);
  }

  // INITIAL DISPLAY

  displayMovies();
  loadPopularMovies();
});
