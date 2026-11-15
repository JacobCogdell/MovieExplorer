import { useState, useEffect } from "react";
import MovieGrid from "../components/MovieGrid";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { getTrendingMovies } from "../services/movieService";

function Home({ favorites, setFavorites }) {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState("All");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);

        const movieData = await getTrendingMovies();
        setTrendingMovies(movieData);
      } catch (err) {
        setError("Failed to load movies. Please try again later.");
        setTrendingMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <main className="main-content">
        <LoadingSpinner />
      </main>
    );
  }

  if (error) {
    return (
      <main className="main-content">
        <ErrorMessage message={error} />
      </main>
    );
  }

  const filteredMovies =
  selectedGenre === "All"
    ? trendingMovies
    : trendingMovies.filter((movie) =>
        movie.genre_ids?.includes(Number(selectedGenre))
      );

  return (
    <main className="main-content">
      <div className="content-header">
        <h2>Trending Movies</h2>
        <div className="genre-filter">
          <label htmlFor="genre">Genre:</label>

          <select
            id="genre"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            <option value="All">All Genres</option>
            <option value="28">Action</option>
            <option value="35">Comedy</option>
            <option value="18">Drama</option>
            <option value="27">Horror</option>
            <option value="878">Science Fiction</option>
          </select>
        </div>

        <p>Discover trending films</p>
      </div>

      <MovieGrid 
        movies={filteredMovies}
        favorites={favorites}
        setFavorites={setFavorites}
      />
    </main>
  );
}

export default Home;
