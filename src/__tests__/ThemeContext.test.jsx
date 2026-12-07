import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useTheme, ThemeProvider } from "../contexts/ThemeContext";

function TestComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <div>Theme: {theme}</div>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </>
  );
}

describe("ThemeContext", () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.className = "";
  });

  test("loads default theme", () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(
      screen.getByText("Theme: dark")
    ).toBeInTheDocument();
  });

  test("toggles theme", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    await user.click(
      screen.getByText("Toggle Theme")
    );

    expect(
      screen.getByText("Theme: light")
    ).toBeInTheDocument();

    expect(
      localStorage.getItem("theme")
    ).toBe("light");

    expect(document.body.className)
      .toBe("light");
  });
});