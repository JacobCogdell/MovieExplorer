import { useContext } from "react";
import { MovieContext } from "../contexts/MovieContext";
import { useTheme } from "../contexts/ThemeContext";

function Profile({ favorites }) {
  const { watchlist } = useContext(MovieContext);
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="main-content">
      <div className="content-header">
        <h2>User Profile</h2>
        <p>Your Movie Explorer statistics</p>
      </div>

      <div className="profile-card">
        <h3>Jacob Cogdell</h3>

        <p>
          <strong>Favorite Movies:</strong> {favorites.length}
        </p>

        <p>
          <strong>Watchlist Movies:</strong> {watchlist.length}
        </p>

        <p>
          <strong>Account Type:</strong> Movie Explorer User
        </p>

        <p>
          <strong>Theme:</strong> {theme}
        </p>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
        >
          {theme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode"}
        </button>

      </div>
    </main>
  );
}

export default Profile;