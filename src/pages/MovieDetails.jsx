import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails, IMAGE_BASE } from "../api/tmdb";

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const load = async () => {
            const data = await getMovieDetails(id);
            setMovie(data);
        };
        load();
    }, [id]);

    if (!movie) return <p>Loading...</p>;

    return (
        <div className="page-enter">
            <h2 className="animate-slide-up">{movie.title}</h2>

            <img
                src={`${IMAGE_BASE}${movie.poster_path}`}
                alt={movie.title}
                width="300"
                className="hover-scale animate-fade-in"
                style={{ borderRadius: '12px', margin: '20px 0' }}
            />

            <p className="animate-slide-up" style={{ maxWidth: '600px', margin: '0 auto 20px', lineHeight: '1.6' }}>{movie.overview}</p>
            <p className="animate-slide-up">⭐ {movie.vote_average}</p>
            <p className="animate-slide-up">📅 {movie.release_date}</p>
        </div>
    );
};

export default MovieDetails;