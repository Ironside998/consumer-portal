// context/AuthContext.jsx
import React, { createContext, useContext, useState } from "react";
import api from "../api/axiosInstance";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem("consumer_auth");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (username, password) => {
    try {
      const res = await api.post("/auth/login", { username, password });
      const { token, role, meter_id } = res.data;

      if (role !== "consumer") {
        return { success: false, error: "This portal is for consumers only." };
      }

      const session = { token, meter_id, username };
      localStorage.setItem("consumer_auth", JSON.stringify(session));
      setAuth(session);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.detail || "Invalid username or password.";
      return { success: false, error: msg };
    }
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

export function useAuth() {
  return useContext(AuthContext);
}