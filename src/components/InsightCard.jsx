// components/InsightCard.jsx
// Displays a single AI-generated insight/suggestion as a card.
// Shows the icon, timestamp, and the suggestion message.

import React from "react";

const typeColors = {
  peak_usage: "#ef4444",
  renewable_surplus: "#22c55e",
  trend_up: "#f59e0b",
  trend_down: "#3b82f6",
};

const typeLabels = {
  peak_usage: "Peak Usage Alert",
  renewable_surplus: "Renewable Surplus",
  trend_up: "Consumption Increasing",
  trend_down: "Consumption Decreasing",
};

function formatTimestamp(iso) {
  const date = new Date(iso);
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function InsightCard({ insight }) {
  const accentColor = typeColors[insight.type] ?? "#94a3b8";
  const typeLabel = typeLabels[insight.type] ?? "Insight";

  return (
    <div
      className="insight-card"
      style={{ borderLeft: `3px solid ${accentColor}` }}
    >
      <div className="icon">{insight.icon}</div>
      <div className="content">
        <div className="meta">
          <span
            style={{
              color: accentColor,
              fontWeight: 600,
              marginRight: 8,
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {typeLabel}
          </span>
          <span>{formatTimestamp(insight.timestamp)}</span>
        </div>
        <p>{insight.message}</p>
      </div>
    </div>
  );
}