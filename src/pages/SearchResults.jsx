import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MovieGrid from "../components/MovieGrid";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { searchMovies } from "../services/movieService";

function SearchResults({ favorites, setFavorites }) {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q");

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadResults = async () => {
      if (!query) return;

      try {
        setLoading(true);
        setError("");

        const results = await searchMovies(query);

        setMovies(results);
      } catch (err) {
        setError("Failed to load search results.");
      } finally {
        setLoading(false);
      }
    };

    loadResults();
  }, [query]);

  return (
    <main className="main-content">
      <h1>Search Results</h1>

      <p>
        Results for: <strong>{query}</strong>
      </p>

      {loading && <LoadingSpinner />}

      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <MovieGrid
          movies={movies}
          favorites={favorites}
          setFavorites={setFavorites}
        />
      )}
    </main>
  );
}

export default SearchResults;