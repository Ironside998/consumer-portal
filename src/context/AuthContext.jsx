// context/AuthContext.jsx
// Provides authentication state globally across the app.
// Stores the JWT token and meter_id after login.
// When you have a real backend, the login() function is where
// you replace the mock check with an axios.post() call.

import React, { createContext, useContext, useState } from "react";
import { mockUser } from "../mock/mockData";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    // Persist login across page refresh
    const stored = localStorage.getItem("consumer_auth");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (username, password) => {
    // --- MOCK CHECK ---
    // Replace this block with:
    // const res = await axios.post("/api/auth/login", { username, password });
    // const { token, meter_id } = res.data;
    if (username === mockUser.username && password === mockUser.password) {
      const session = {
        token: mockUser.token,
        meter_id: mockUser.meter_id,
        username: mockUser.username,
      };
      localStorage.setItem("consumer_auth", JSON.stringify(session));
      setAuth(session);
      return { success: true };
    }
    return { success: false, error: "Invalid username or password." };
  };

  const logout = () => {
    localStorage.removeItem("consumer_auth");
    setAuth(null);
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook — use this in any component instead of useContext(AuthContext)
export function useAuth() {
  return useContext(AuthContext);
}