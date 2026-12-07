import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "../components/Header";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import { AuthProvider } from "../contexts/AuthContext";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Header", () => {
  test("navigates when search button is clicked", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </AuthProvider>
    );

    const input = screen.getByPlaceholderText(
      "Search movies..."
    );

    await user.type(input, "Batman");

    await user.click(
      screen.getByRole("button", {
        name: /search/i,
      })
    );

    expect(mockNavigate).toHaveBeenCalledWith(
      "/search?q=Batman"
    );
  });

  test("does not navigate on empty search", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </AuthProvider>
    );

    await user.click(
      screen.getByRole("button", {
        name: /search/i,
      })
    );

    expect(mockNavigate).not.toHaveBeenCalled();
  });
});