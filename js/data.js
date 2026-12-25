// ==========================================
// 1. LOCAL MOVIE DATA
// ==========================================

export const movies = [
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

// ==========================================
// 2. MOVIE STATE
// ==========================================

export let popularMoviesData = [];
export let searchResultsData = [];

let nextId = 5;

export function setPopularMoviesData(data) {
  popularMoviesData = data;
}

export function setSearchResultsData(data) {
  searchResultsData = data;
}

export function getNextId() {
  return nextId++;
}

// ==========================================
// 3. HTML SAFETY HELPER
// ==========================================

export function escapeHTML(value) {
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

// ==========================================
// 4. SORT MOVIES
// ==========================================

export function sortMovies(movieArray, sortType) {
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

// ==========================================
// 5. FILTER MOVIES
// ==========================================

export function matchesFilter(movie, filter) {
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

// ==========================================
// 6. ADD AND REMOVE MOVIES
// ==========================================

export function addMovie(movie) {
  const existingMovie = movies.find(function (item) {
    return Number(item.id) === Number(movie.id);
  });

  if (existingMovie) return false;

  movies.push(movie);

  return true;
}

export function removeMovie(movieId) {
  const movieIndex = movies.findIndex(function (item) {
    return Number(item.id) === Number(movieId);
  });

  if (movieIndex === -1) return false;

  movies.splice(movieIndex, 1);

  return true;
}

// ==========================================
// 7. UPDATE MOVIE PROPERTIES
// ==========================================

export function toggleFavorite(movieId) {
  const movie = movies.find(function (item) {
    return Number(item.id) === Number(movieId);
  });

  if (!movie) return;

  movie.favorite = !movie.favorite;

  return movie;
}

export function toggleWatch(movieId) {
  const movie = movies.find(function (item) {
    return Number(item.id) === Number(movieId);
  });

  if (!movie) return;

  movie.watched = !movie.watched;

  return movie;
}
