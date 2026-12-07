import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider, useAuth } from "../contexts/AuthContext";

function TestComponent() {
  const {
    user,
    login,
    logout,
    isAuthenticated,
  } = useAuth();

  return (
    <>
      <div>
        Authenticated: {isAuthenticated ? "Yes" : "No"}
      </div>

      <div>
        User: {user ? user.username : "None"}
      </div>

      <button
        onClick={() => login("Jacob")}
      >
        Login
      </button>

      <button
        onClick={logout}
      >
        Logout
      </button>
    </>
  );
}

describe("AuthContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("logs user in", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await user.click(
      screen.getByText("Login")
    );

    expect(
      screen.getByText("Authenticated: Yes")
    ).toBeInTheDocument();

    expect(
      screen.getByText("User: Jacob")
    ).toBeInTheDocument();
  });

  test("logs user out", async () => {
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await user.click(
      screen.getByText("Login")
    );

    await user.click(
      screen.getByText("Logout")
    );

    expect(
      screen.getByText("Authenticated: No")
    ).toBeInTheDocument();

    expect(
      screen.getByText("User: None")
    ).toBeInTheDocument();
  });
});