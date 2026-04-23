import { Link } from "react-router-dom";
import { IMAGE_BASE } from "../api/tmdb";
import { useFavorites } from "../context/FavoritesContext";

const MovieCard = ({ movie }) => {
    const { addFavorite } = useFavorites();

    return (
        <div className="movie-card hover-scale animate-slide-up">
            <img
                src={
                    movie.poster_path
                        ? `${IMAGE_BASE}${movie.poster_path}`
                        : "https://via.placeholder.com/150"
                }
                alt={movie.title}
            />

            <h4>{movie.title}</h4>
            <p>⭐ {movie.vote_average}</p>

            <Link to={`/movie/${movie.id}`}>View</Link>

            <button onClick={() => addFavorite(movie)}>
                ❤️ Add
            </button>
        </div>
    );
};

export default MovieCard;