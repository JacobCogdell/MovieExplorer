import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

const handleSearch = () => {
  if (!query.trim()) return;

  navigate(`/search?q=${encodeURIComponent(query)}`);
};

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="app-title">Movie Explorer</Link>

        <nav className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/watchlist" className="nav-link">Watchlist</Link>
          <Link to="/favorites" className="nav-link">Favorites</Link>
          <Link to="/profile" className="nav-link">Profile</Link>
        </nav>

        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search movies..."
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <button 
            className="search-button"
            onClick={handleSearch}
          >
            Search
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;
