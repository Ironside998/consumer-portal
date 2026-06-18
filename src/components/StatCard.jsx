// components/StatCard.jsx
// Reusable card for displaying a single key metric.
// Used on the Dashboard for current load, energy today, and bill today.

import React from "react";

export default function StatCard({ label, value, unit, sub, accentColor }) {
  return (
    <div className="stat-card">
      <span className="label">{label}</span>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span
          className="value"
          style={accentColor ? { color: accentColor } : {}}
        >
          {value}
        </span>
        {unit && <span className="unit">{unit}</span>}
      </div>
      {sub && <span className="sub">{sub}</span>}
    </div>
  );
}