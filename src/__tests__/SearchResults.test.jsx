import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { MovieProvider } from "../contexts/MovieContext";
import { vi } from "vitest";
import SearchResults from "../pages/SearchResults";

vi.mock("../services/movieService", () => ({
  searchMovies: vi.fn(),
}));

import { searchMovies } from "../services/movieService";

describe("SearchResults", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("displays search results", async () => {
    searchMovies.mockResolvedValue([
      {
        id: 1,
        title: "Batman",
        vote_average: 8.2,
        release_date: "2022-03-04",
      },
    ]);

    render(
      <MemoryRouter initialEntries={["/search?q=Batman"]}>
        <MovieProvider>
          <SearchResults
            favorites={[]}
            setFavorites={vi.fn()}
          />
        </MovieProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText("Batman")
      ).toBeInTheDocument();
    });

    expect(searchMovies).toHaveBeenCalledWith(
      "Batman"
    );
  });

  test("shows error message when search fails", async () => {
    searchMovies.mockRejectedValue(
      new Error("Search failed")
    );

    render(
      <MemoryRouter initialEntries={["/search?q=Batman"]}>
        <MovieProvider>
          <SearchResults
            favorites={[]}
            setFavorites={vi.fn()}
          />
        </MovieProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText(
          "Failed to load search results."
        )
      ).toBeInTheDocument();
    });
  });
});