// pages/Tariff.jsx
import React, { useState, useEffect } from "react";
import api from "../api/axiosInstance";

const RATE_META = {
  0.12: { label: "Off-Peak", bg: "#1e3a5f", text: "#60a5fa" },
  0.18: { label: "Standard", bg: "#1e4a3a", text: "#4ade80" },
  0.24: { label: "Peak",     bg: "#4a1e1e", text: "#f87171" },
};

function getRateMeta(rate) {
  return RATE_META[rate] ?? { label: "Unknown", bg: "#1e2130", text: "#94a3b8" };
}

export default function Tariff() {
  const [heatmapData, setHeatmapData] = useState([]);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  useEffect(() => {
    api.get("/consumer/tariff-heatmap")
      .then((res) => setHeatmapData(res.data.data))
      .catch((err) => console.error("Failed to fetch tariff heatmap:", err));
  }, []);

  return (
    <div className="page">
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Tariff Pattern</h2>
          <p style={styles.subtitle}>
            Hourly tariff rates over the past 7 days — use this to plan when
            to run high-power appliances
          </p>
        </div>
      </div>

      <div style={styles.legend}>
        {Object.entries(RATE_META).map(([rate, meta]) => (
          <div key={rate} style={styles.legendItem}>
            <div style={{ ...styles.legendSwatch, backgroundColor: meta.bg, border: `1px solid ${meta.text}44` }} />
            <span style={{ color: meta.text, fontSize: 13 }}>
              {meta.label} — ₹{parseFloat(rate).toFixed(2)}/kWh
            </span>
          </div>
        ))}
      </div>

      <div className="card" style={{ overflowX: "auto", padding: 24 }}>
        <div style={styles.hourRow}>
          <div style={styles.dayLabelSpacer} />
          {hours.map((h) => (
            <div key={h} style={styles.hourLabel}>{h.toString().padStart(2, "0")}</div>
          ))}
        </div>

        {heatmapData.map((row) => (
          <div key={row.day} style={styles.dayRow}>
            <div style={styles.dayLabel}>{row.day}</div>
            {row.hours.map(({ hour, rate }) => {
              const meta = getRateMeta(rate);
              return (
                <div
                  key={hour}
                  title={`${row.day} ${hour.toString().padStart(2, "0")}:00 — ₹${rate}/kWh (${meta.label})`}
                  style={{ ...styles.cell, backgroundColor: meta.bg, borderColor: `${meta.text}22` }}
                />
              );
            })}
          </div>
        ))}

        <div style={{ ...styles.hourRow, marginTop: 4 }}>
          <div style={styles.dayLabelSpacer} />
          {hours.map((h) => (
            <div key={h} style={styles.hourLabel}>
              {h % 6 === 0 ? `${h.toString().padStart(2, "0")}:00` : ""}
            </div>
          ))}
        </div>
      </div>

      <div style={styles.tipPanel}>
        <span style={styles.tipIcon}>💡</span>
        <p style={styles.tipText}>
          <strong style={{ color: "#f1f5f9" }}>Tip:</strong> Off-peak hours
          (midnight–06:00) are consistently the cheapest. Running your
          dishwasher, washing machine, or EV charger during these hours can
          meaningfully reduce your weekly bill.
        </p>
      </div>
    </div>
  );
}

const styles = {
  header: { marginBottom: 20 },
  title: { fontSize: 22, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" },
  subtitle: { fontSize: 13, color: "#94a3b8", marginTop: 4, maxWidth: 560 },
  legend: { display: "flex", gap: 20, marginBottom: 16, flexWrap: "wrap" },
  legendItem: { display: "flex", alignItems: "center", gap: 8 },
  legendSwatch: { width: 18, height: 18, borderRadius: 4 },
  hourRow: { display: "flex", alignItems: "center", marginBottom: 2 },
  hourLabel: { flex: 1, minWidth: 28, textAlign: "center", fontSize: 10, color: "#475569" },
  dayLabelSpacer: { width: 44, flexShrink: 0 },
  dayRow: { display: "flex", alignItems: "center", marginBottom: 4, gap: 2 },
  dayLabel: { width: 44, flexShrink: 0, fontSize: 12, fontWeight: 600, color: "#94a3b8" },
  cell: { flex: 1, minWidth: 28, height: 36, borderRadius: 4, border: "1px solid transparent", cursor: "default" },
  tipPanel: { marginTop: 20, display: "flex", gap: 12, alignItems: "flex-start", backgroundColor: "#1e2130", border: "1px solid #2d3148", borderRadius: 10, padding: "16px 20px" },
  tipIcon: { fontSize: 20, flexShrink: 0 },
  tipText: { fontSize: 14, color: "#94a3b8", lineHeight: 1.6 },
};