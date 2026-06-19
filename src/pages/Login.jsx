// pages/Login.jsx
// Login page with username + password fields.
// Password is validated client-side with a regex before submission.
// On success, stores JWT + meter_id via AuthContext and redirects to dashboard.

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Must be 8+ chars, 1 uppercase, 1 digit, 1 special character
const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) {
      newErrors.username = "Username is required.";
    }
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (!PASSWORD_REGEX.test(password)) {
      newErrors.password =
        "Password must be 8+ characters with at least one uppercase letter, one digit, and one special character.";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const result = await login(username, password);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setServerError(result.error);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Logo / Brand */}
        <div style={styles.brand}>
          <span style={styles.brandIcon}>⚡</span>
          <h1 style={styles.brandName}>EnergyPortal</h1>
        </div>
        <p style={styles.subtitle}>
          Sign in to view your energy usage and insights
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. consumer1"
              autoComplete="username"
            />
            {errors.username && (
              <span className="error-msg">{errors.username}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
            {errors.password && (
              <span className="error-msg">{errors.password}</span>
            )}
          </div>

          {serverError && (
            <p className="error-msg" style={{ marginBottom: 12 }}>
              {serverError}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center", marginTop: 4 }}
          >
            Sign In
          </button>
        </form>

        {/* Dev hint */}
        <p style={styles.hint}>
          Demo credentials: <strong>consumer1</strong> /{" "}
          <strong>Password1!</strong>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0f1117",
    padding: 20,
  },
  card: {
    backgroundColor: "#1e2130",
    border: "1px solid #2d3148",
    borderRadius: 12,
    padding: "36px 32px",
    width: "100%",
    maxWidth: 420,
    boxShadow: "0 4px 24px rgba(0,0,0,0.5)",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
  },
  brandIcon: {
    fontSize: 28,
  },
  brandName: {
    fontSize: 22,
    fontWeight: 700,
    color: "#f1f5f9",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    marginBottom: 28,
  },
  hint: {
    marginTop: 20,
    fontSize: 12,
    color: "#475569",
    textAlign: "center",
  },
};