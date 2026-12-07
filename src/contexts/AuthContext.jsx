import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("auth");

    return saved ? JSON.parse(saved) : null;
  });

  const login = (username) => {
    const authData = {
      username,
      token: "demo-jwt-token",
    };

    localStorage.setItem(
      "auth",
      JSON.stringify(authData)
    );

    setUser(authData);
  };

  const logout = () => {
    localStorage.removeItem("auth");
    setUser(null);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}