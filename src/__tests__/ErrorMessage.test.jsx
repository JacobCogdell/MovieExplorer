import { render, screen } from "@testing-library/react";
import ErrorMessage from "../components/ErrorMessage";

describe("ErrorMessage", () => {
  test("renders default error heading and message", () => {
    render(
      <ErrorMessage message="Failed to load movies." />
    );

    expect(
      screen.getByText("Oops! Something went wrong")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Failed to load movies.")
    ).toBeInTheDocument();
  });
});