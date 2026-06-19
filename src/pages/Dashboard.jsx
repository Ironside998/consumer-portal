// pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import StatCard from "../components/StatCard";
import TariffBadge from "../components/TariffBadge";
import Load24hChart from "../components/Load24hChart";
import Load30dChart from "../components/Load30dChart";
import api from "../api/axiosInstance";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await api.get("/consumer/live");
      setStats(res.data);
    } catch (err) {
      console.error("Failed to fetch live stats:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page">
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>My Dashboard</h2>
          <p style={styles.subtitle}>
            Live updates every 30 seconds · Meter ID:{" "}
            <span style={styles.meterId}>
              {stats?.meter_id ?? "..."}
            </span>
          </p>
        </div>
        <div style={styles.liveIndicator}>
          <span style={styles.liveDot} />
          LIVE
        </div>
      </div>

      <div style={styles.topGrid}>
        <StatCard
          label="Current Load"
          value={loading ? "..." : stats?.current_load_kw ?? "—"}
          unit="kW"
          sub="Updated just now"
          accentColor="#22c55e"
        />
        <StatCard
          label="Energy Today"
          value={loading ? "..." : stats?.energy_today_kwh ?? "—"}
          unit="kWh"
          sub="Since midnight UTC"
        />
        <StatCard
          label="Estimated Bill Today"
          value={loading ? "..." : `₹${stats?.bill_today_inr?.toFixed(2) ?? "—"}`}
          sub="Based on actual tariff rates"
          accentColor="#f59e0b"
        />
        <TariffBadge />
      </div>

      <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 20 }}>
        <Load24hChart />
        <Load30dChart />
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 24,
    flexWrap: "wrap",
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 700,
    color: "#f1f5f9",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    fontSize: 13,
    color: "#94a3b8",
    marginTop: 4,
  },
  meterId: {
    color: "#3b82f6",
    fontWeight: 600,
  },
  liveIndicator: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 11,
    fontWeight: 700,
    color: "#22c55e",
    letterSpacing: "0.1em",
    backgroundColor: "rgba(34,197,94,0.1)",
    border: "1px solid rgba(34,197,94,0.25)",
    borderRadius: 20,
    padding: "4px 12px",
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    backgroundColor: "#22c55e",
    display: "inline-block",
  },
  topGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 16,
  },
};