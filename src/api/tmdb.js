const API_KEY = "b55a9d8192a7bbcc71acf40dce5ed6b3";
const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

export const fetchTrending = async () => {
    const res = await fetch(
        `${BASE_URL}/trending/movie/day?language=en-US&api_key=${API_KEY}`
    );
    return res.json();
};

export const searchMovies = async (query) => {
    const res = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
    );
    return res.json();
};

export const getMovieDetails = async (id) => {
    const res = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
    );
    return res.json();
};