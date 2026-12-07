import { render, screen, waitFor } from "@testing-library/react";
import Home from "../pages/Home";
import { vi } from "vitest";
import { MovieProvider } from "../contexts/MovieContext";
import { MemoryRouter } from "react-router-dom";

vi.mock("../services/movieService", () => ({
  getTrendingMovies: vi.fn(),
}));

import { getTrendingMovies } from "../services/movieService";

describe("Home", () => {
  test("displays movies returned from API", async () => {
    getTrendingMovies.mockResolvedValue([
      {
        id: 1,
        title: "Jaws",
        vote_average: 8.0,
        release_date: "1975-06-20",
        genre_ids: [28],
      },
    ]);

    render(
      <MemoryRouter>
        <MovieProvider>
          <Home
            favorites={[]}
            setFavorites={vi.fn()}
          />
        </MovieProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText("Jaws")
      ).toBeInTheDocument();
    });
  });

  test("shows error message when API fails", async () => {
    getTrendingMovies.mockRejectedValue(
      new Error("API Failure")
    );

    render(
      <MemoryRouter>
        <MovieProvider>
          <Home
            favorites={[]}
            setFavorites={vi.fn()}
          />
        </MovieProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText(
          "Failed to load movies. Please try again later."
        )
      ).toBeInTheDocument();
    });
  });
});