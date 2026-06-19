// components/TariffBadge.jsx
import React, { useState, useEffect } from "react";
import api from "../api/axiosInstance";

export default function TariffBadge() {
  const [tariff, setTariff] = useState(null);

  const fetchTariff = async () => {
    try {
      const res = await api.get("/consumer/tariff");
      setTariff(res.data);
    } catch (err) {
      console.error("Failed to fetch tariff:", err);
    }
  };

  useEffect(() => {
    fetchTariff();
    const interval = setInterval(fetchTariff, 60000);
    return () => clearInterval(interval);
  }, []);

  if (!tariff) return <div className="card" style={{ padding: 20 }}>Loading tariff...</div>;

  const band = tariff.band.toLowerCase().replace(" ", "-");

  return (
    <div className="card" style={styles.wrapper}>
      <div style={styles.top}>
        <span className="section-title" style={{ marginBottom: 0 }}>
          Current Tariff
        </span>
        <span className={`tariff-badge ${band}`}>{tariff.band}</span>
      </div>

      <div style={styles.rateRow}>
        <span style={styles.rate}>₹{tariff.rate_inr?.toFixed(2)}</span>
        <span style={styles.rateUnit}>/ kWh</span>
      </div>

      <div style={styles.countdown}>
        <span style={styles.countdownIcon}>🕐</span>
        <span style={styles.countdownText}>
          Next band:{" "}
          <strong style={{ color: "#f1f5f9" }}>{tariff.next_band}</strong>{" "}
          in{" "}
          <strong style={{ color: "#f59e0b" }}>
            {tariff.next_band_in_minutes} min
          </strong>
        </span>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display: "flex", flexDirection: "column", gap: 12 },
  top: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  rateRow: { display: "flex", alignItems: "baseline", gap: 6 },
  rate: { fontSize: 36, fontWeight: 700, color: "#f1f5f9", lineHeight: 1 },
  rateUnit: { fontSize: 14, color: "#94a3b8" },
  countdown: {
    display: "flex", alignItems: "center", gap: 8,
    backgroundColor: "#0f1117", borderRadius: 6, padding: "8px 12px",
  },
  countdownIcon: { fontSize: 14 },
  countdownText: { fontSize: 13, color: "#94a3b8" },
};