import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import './App.css';
import { MovieProvider } from "./contexts/MovieContext";
import Watchlist from './pages/Watchlist';
import MovieDetails from './pages/MovieDetails';
import SearchResults from "./pages/SearchResults";
import Profile from "./pages/Profile";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  // Favorites stored in localStorage
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // Sync favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  return (
    <ThemeProvider>
      <AuthProvider>
        <MovieProvider>
          <Router>
            <div className="app">
            <Header />

            <Routes>
              <Route 
                path="/" 
                element={
                  <Home 
                    favorites={favorites} 
                    setFavorites={setFavorites}
                  />
                } 
              />

              <Route
                path="/favorites"
                element={
                  <ProtectedRoute>
                    <Favorites
                      favorites={favorites}
                      setFavorites={setFavorites}
                    />
                  </ProtectedRoute>
                }
              />

              <Route 
                path="/watchlist" 
                element={
                  <ProtectedRoute>
                    <Watchlist 
                      favorites={favorites}
                      setFavorites={setFavorites}
                    />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/movie/:id"
                element={
                  <MovieDetails
                    favorites={favorites}
                    setFavorites={setFavorites}
                  />
                }
              />
    
              <Route
                path="/search"
                element={
                  <SearchResults
                    favorites={favorites}
                    setFavorites={setFavorites}
                  />
                }
              />

              <Route
                path="/login"
                element={<Login />} 
              />

              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile
                      favorites={favorites}
                    />
                  </ProtectedRoute>
                }
              />

            </Routes>
            </div>
          </Router>
        </MovieProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
