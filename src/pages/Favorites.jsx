import { useFavorites } from "../context/FavoritesContext";

const Favorites = () => {
    const { favorites, removeFavorite } = useFavorites();

    return (
        <div className="page-enter">
            <h2>❤️ Favorites</h2>

            <div className="movie-grid">
                {favorites.map((m) => (
                    <div key={m.id} className="movie-card hover-scale animate-slide-up">
                        <h4>{m.title}</h4>
                        <button onClick={() => removeFavorite(m.id)}>
                            Remove
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Favorites;