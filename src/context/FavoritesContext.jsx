import { createContext, useContext, useEffect, useState } from "react";

const FavContext = createContext();
export const useFavorites = () => useContext(FavContext);

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        const data = localStorage.getItem("favorites");
        return data ? JSON.parse(data) : [];
    });

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = (movie) => {
        setFavorites((prev) => {
            if (prev.find((m) => m.id === movie.id)) return prev;
            return [...prev, movie];
        });
    };

    const removeFavorite = (id) => {
        setFavorites((prev) => prev.filter((m) => m.id !== id));
    };

    return (
        <FavContext.Provider value={{ favorites, addFavorite, removeFavorite }}>
            {children}
        </FavContext.Provider>
    );
};