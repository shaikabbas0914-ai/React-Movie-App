import { useEffect, useState } from "react";
import { fetchTrending, searchMovies } from "../api/tmdb";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadTrending();
    }, []);

    const loadTrending = async () => {
        setLoading(true);
        const data = await fetchTrending();
        setMovies(data.results || []);
        setLoading(false);
    };

    const handleSearch = async (query) => {
        if (!query) return loadTrending();

        setLoading(true);
        const data = await searchMovies(query);
        setMovies(data.results || []);
        setLoading(false);
    };

    return (
        <div className="page-enter">
            <h1>🎬 Movie App</h1>

            <SearchBar onSearch={handleSearch} />

            {loading && <Loader />}

            <div className="movie-grid">
                {movies.map((m) => (
                    <MovieCard key={m.id} movie={m} />
                ))}
            </div>
        </div>
    );
};

export default Home;