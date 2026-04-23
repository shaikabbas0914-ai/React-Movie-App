import { useState } from "react";

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState("");

    return (
        <div className="search-container animate-fade-in">
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies..."
            />
            <button onClick={() => onSearch(query)}>Search</button>
        </div>
    );
};

export default SearchBar;