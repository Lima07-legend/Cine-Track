// ==========================================
// 1. TMDB API CONFIGURATION
// ==========================================

const TMDB_API_KEY = "220ca886a35f864f29c05735701cfebb";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_URL = "https://image.tmdb.org/t/p/w500";


// ==========================================
// 2. GENRE MAP
// ==========================================

const GENRE_MAP = {
    28: "Action",
    12: "Adventure",
    16: "Animation",
    35: "Comedy",
    80: "Crime",
    99: "Documentary",
    18: "Drama",
    14: "Fantasy",
    27: "Horror",
    10749: "Romance",
    878: "Science Fiction",
    53: "Thriller",
    10752: "War",
    37: "Western"
};


// ==========================================
// 3. CLEAN API RESPONSE
// ==========================================

function cleanMovieData(movie) {

    const genreIds = movie.genre_ids || [];

    const genres = genreIds.map(function(id) {
        return GENRE_MAP[id];
    }).filter(Boolean);

    return {
        id: movie.id,
        title: movie.title || movie.original_title || "Untitled",
        year: movie.release_date
            ? movie.release_date.slice(0, 4)
            : "TBA",
        genre: genres.length > 0
            ? genres.join(" / ")
            : "Movie",
        rating: Number(movie.vote_average || 0).toFixed(1),
        image: movie.poster_path
            ? `${TMDB_IMAGE_URL}${movie.poster_path}`
            : "",
        description: movie.overview || "No description available.",
        watched: false,
        favorite: false
    };

}


// ==========================================
// 4. FETCH POPULAR MOVIES
// ==========================================

async function getPopularMovies() {

    const url = new URL(`${TMDB_BASE_URL}/movie/popular`);

    url.searchParams.set("api_key", TMDB_API_KEY);
    url.searchParams.set("language", "en-US");
    url.searchParams.set("page", "1");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not fetch popular movies.");
    }

    const data = await response.json();

    return data.results.map(cleanMovieData);

}


// ==========================================
// 5. SEARCH MOVIES ON TMDB
// ==========================================

async function searchTMDBMovies(searchTitle) {

    if (!searchTitle.trim()) {
        return [];
    }

    const url = new URL(`${TMDB_BASE_URL}/search/movie`);

    url.searchParams.set("api_key", TMDB_API_KEY);
    url.searchParams.set("query", searchTitle);
    url.searchParams.set("language", "en-US");
    url.searchParams.set("page", "1");

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("TMDB movie search failed.");
    }

    const data = await response.json();

    return data.results.map(cleanMovieData);

}


// ==========================================
// 6. MAKE API FUNCTIONS AVAILABLE
// ==========================================

window.CineTrackAPI = {
    getPopularMovies,
    searchTMDBMovies
};