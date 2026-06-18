// pages/Dashboard.jsx
// Main dashboard page shown after login.
// Displays live stats, current tariff, 24h chart, and 30d chart.
// Live stats refresh every 30 seconds (simulated with mock data).

import React, { useState, useEffect } from "react";
import StatCard from "../components/StatCard";
import TariffBadge from "../components/TariffBadge";
import Load24hChart from "../components/Load24hChart";
import Load30dChart from "../components/Load30dChart";
import { mockLiveStats } from "../mock/mockData";

function useLiveStats() {
  const [stats, setStats] = useState(mockLiveStats);

  useEffect(() => {
    // Simulates a live polling update every 30 seconds.
    // Replace this with: axios.get("/api/consumer/live", { headers: { Authorization: `Bearer ${token}` } })
    const interval = setInterval(() => {
      setStats({
        ...mockLiveStats,
        // Slightly vary the current load to simulate live updates
        current_load_kw: parseFloat(
          (mockLiveStats.current_load_kw + (Math.random() - 0.5) * 0.4).toFixed(2)
        ),
      });
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return stats;
}

export default function Dashboard() {
  const stats = useLiveStats();

  return (
    <div className="page">
      {/* Page header */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>My Dashboard</h2>
          <p style={styles.subtitle}>
            Live updates every 30 seconds · Meter ID:{" "}
            <span style={styles.meterId}>MTR-001</span>
          </p>
        </div>
        <div style={styles.liveIndicator}>
          <span style={styles.liveDot} />
          LIVE
        </div>
      </div>

      {/* Top stat cards + tariff */}
      <div style={styles.topGrid}>
        <StatCard
          label="Current Load"
          value={stats.current_load_kw}
          unit="kW"
          sub="Updated just now"
          accentColor="#22c55e"
        />
        <StatCard
          label="Energy Today"
          value={stats.energy_today_kwh}
          unit="kWh"
          sub="Since midnight UTC"
        />
        <StatCard
          label="Estimated Bill Today"
          value={`${stats.currency}${stats.bill_today.toFixed(2)}`}
          sub="Based on actual tariff rates"
          accentColor="#f59e0b"
        />
        <TariffBadge />
      </div>

      {/* Charts */}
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
    animation: "pulse 1.5s infinite",
  },
  topGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 16,
  },
};