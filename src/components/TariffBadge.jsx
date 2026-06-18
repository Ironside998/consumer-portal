// components/TariffBadge.jsx
// Displays the current tariff band as a colour-coded pill badge.
// Also shows the current rate and countdown to next band transition.

import React, { useState, useEffect } from "react";
import { mockTariff } from "../mock/mockData";

export default function TariffBadge() {
  const [minutesLeft, setMinutesLeft] = useState(
    mockTariff.next_band_in_minutes
  );

  // Count down the minutes until next tariff band
  useEffect(() => {
    const timer = setInterval(() => {
      setMinutesLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const band = mockTariff.band.toLowerCase().replace(" ", "-");

  return (
    <div className="card" style={styles.wrapper}>
      <div style={styles.top}>
        <span className="section-title" style={{ marginBottom: 0 }}>
          Current Tariff
        </span>
        <span className={`tariff-badge ${band}`}>{mockTariff.band}</span>
      </div>

      <div style={styles.rateRow}>
        <span style={styles.rate}>
          {mockTariff.currency}
          {mockTariff.rate.toFixed(2)}
        </span>
        <span style={styles.rateUnit}>/ kWh</span>
      </div>

      <div style={styles.countdown}>
        <span style={styles.countdownIcon}>🕐</span>
        <span style={styles.countdownText}>
          Next band:{" "}
          <strong style={{ color: "#f1f5f9" }}>{mockTariff.next_band}</strong>{" "}
          in{" "}
          <strong style={{ color: "#f59e0b" }}>
            {minutesLeft} min
          </strong>
        </span>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  top: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rateRow: {
    display: "flex",
    alignItems: "baseline",
    gap: 6,
  },
  rate: {
    fontSize: 36,
    fontWeight: 700,
    color: "#f1f5f9",
    lineHeight: 1,
  },
  rateUnit: {
    fontSize: 14,
    color: "#94a3b8",
  },
  countdown: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#0f1117",
    borderRadius: 6,
    padding: "8px 12px",
  },
  countdownIcon: {
    fontSize: 14,
  },
  countdownText: {
    fontSize: 13,
    color: "#94a3b8",
  },
};