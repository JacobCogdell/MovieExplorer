import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useContext } from "react";
import { MovieProvider, MovieContext } from "../contexts/MovieContext";

function TestComponent() {
  const {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
  } = useContext(MovieContext);

  return (
    <>
      <div>Count: {watchlist.length}</div>

      <button
        onClick={() =>
          addToWatchlist({
            id: 1,
            title: "Jaws",
          })
        }
      >
        Add Movie
      </button>

      <button
        onClick={() => removeFromWatchlist(1)}
      >
        Remove Movie
      </button>
    </>
  );
}

describe("MovieContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("adds movie to watchlist", async () => {
    const user = userEvent.setup();

    render(
      <MovieProvider>
        <TestComponent />
      </MovieProvider>
    );

    await user.click(
      screen.getByText("Add Movie")
    );

    expect(
      screen.getByText("Count: 1")
    ).toBeInTheDocument();
  });

  test("removes movie from watchlist", async () => {
    const user = userEvent.setup();

    render(
      <MovieProvider>
        <TestComponent />
      </MovieProvider>
    );

    await user.click(
      screen.getByText("Add Movie")
    );

    await user.click(
      screen.getByText("Remove Movie")
    );

    expect(
      screen.getByText("Count: 0")
    ).toBeInTheDocument();
  });
});