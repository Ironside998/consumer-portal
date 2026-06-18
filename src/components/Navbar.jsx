// components/Navbar.jsx
// Top navigation bar shown on all pages after login.
// Links to Dashboard, Tariff, and Insights pages.
// Shows the logged-in username and a logout button.

import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/tariff", label: "Tariff" },
  { to: "/insights", label: "Insights" },
];

export default function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Brand */}
        <div style={styles.brand}>
          <span style={styles.brandIcon}>⚡</span>
          <span style={styles.brandText}>EnergyPortal</span>
        </div>

        {/* Nav links */}
        <div style={styles.links}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                ...styles.link,
                ...(isActive ? styles.linkActive : {}),
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* User + logout */}
        <div style={styles.right}>
          <span style={styles.username}>
            {auth?.username ?? "consumer"}
          </span>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: "#1a1d27",
    borderBottom: "1px solid #2d3148",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  inner: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "0 20px",
    height: 56,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
  },
  brandIcon: {
    fontSize: 20,
  },
  brandText: {
    fontWeight: 700,
    fontSize: 16,
    color: "#f1f5f9",
    letterSpacing: "-0.02em",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
  link: {
    padding: "6px 14px",
    borderRadius: 6,
    fontSize: 14,
    fontWeight: 500,
    color: "#94a3b8",
    transition: "color 0.15s, background 0.15s",
  },
  linkActive: {
    color: "#f1f5f9",
    backgroundColor: "#252840",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    flexShrink: 0,
  },
  username: {
    fontSize: 13,
    color: "#94a3b8",
  },
  logoutBtn: {
    background: "transparent",
    border: "1px solid #2d3148",
    borderRadius: 6,
    color: "#94a3b8",
    fontSize: 13,
    padding: "5px 12px",
    cursor: "pointer",
    transition: "all 0.15s",
  },
};