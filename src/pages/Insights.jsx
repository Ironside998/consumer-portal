// pages/Insights.jsx
// Displays AI-generated insight cards for the logged-in consumer.
// Each card is timestamped and colour-coded by insight type.
// If no insights are active, shows a default "all normal" message.

import React, { useState, useEffect } from "react";
import InsightCard from "../components/InsightCard";
import { mockInsights } from "../mock/mockData";
import api from "../api/axiosInstance";

export default function Insights() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate an API fetch delay.
    // Replace with: axios.get("/api/consumer/insights", { headers: { Authorization: `Bearer ${token}` } })
    api.get("/consumer/insights")
  .then((res) => {
    setInsights(res.data.data);
    setLoading(false);
  })
  .catch((err) => {
    console.error("Failed to fetch insights:", err);
    setLoading(false);
  });
  }, []);

  return (
    <div className="page">
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>AI Insights</h2>
          <p style={styles.subtitle}>
            Personalised suggestions based on your consumption patterns,
            tariff schedule, and renewable generation forecast
          </p>
        </div>
        <div style={styles.badge}>
          {insights.length} active suggestion{insights.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div style={styles.loading}>
          <span style={styles.spinner}>⟳</span> Fetching your insights…
        </div>
      )}

      {/* Insights list */}
      {!loading && insights.length > 0 && (
        <div style={styles.list}>
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && insights.length === 0 && (
        <div style={styles.emptyState}>
          <span style={styles.emptyIcon}>✅</span>
          <div>
            <p style={styles.emptyTitle}>All looks good</p>
            <p style={styles.emptyText}>
              Your consumption patterns look normal. No suggestions at this
              time — check back tomorrow for updated insights.
            </p>
          </div>
        </div>
      )}

      {/* Info footer */}
      {!loading && (
        <div style={styles.footer}>
          <span style={styles.footerIcon}>ℹ️</span>
          <p style={styles.footerText}>
            Insights are generated server-side and refreshed once per day at
            midnight UTC. Numerical figures are calculated from your actual
            meter readings and the applicable tariff schedule.
          </p>
        </div>
      )}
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
    maxWidth: 520,
  },
  badge: {
    backgroundColor: "rgba(59,130,246,0.12)",
    border: "1px solid rgba(59,130,246,0.3)",
    color: "#3b82f6",
    borderRadius: 20,
    padding: "4px 14px",
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    alignSelf: "flex-start",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  loading: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    color: "#94a3b8",
    fontSize: 14,
    padding: "32px 0",
  },
  spinner: {
    fontSize: 18,
    display: "inline-block",
    animation: "spin 1s linear infinite",
  },
  emptyState: {
    display: "flex",
    alignItems: "flex-start",
    gap: 16,
    backgroundColor: "#1e2130",
    border: "1px solid #2d3148",
    borderRadius: 10,
    padding: "24px 20px",
  },
  emptyIcon: {
    fontSize: 28,
    flexShrink: 0,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: "#f1f5f9",
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: "#94a3b8",
    lineHeight: 1.6,
  },
  footer: {
    marginTop: 28,
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
    backgroundColor: "#1e2130",
    border: "1px solid #2d3148",
    borderRadius: 10,
    padding: "16px 20px",
  },
  footerIcon: {
    fontSize: 16,
    flexShrink: 0,
  },
  footerText: {
    fontSize: 13,
    color: "#475569",
    lineHeight: 1.6,
  },
};