import { render, screen } from "@testing-library/react";
import LoadingSpinner from "../components/LoadingSpinner";

describe("LoadingSpinner", () => {
  test("renders loading message", () => {
    render(<LoadingSpinner />);

    expect(
      screen.getByText("Loading movies...")
    ).toBeInTheDocument();
  });
});