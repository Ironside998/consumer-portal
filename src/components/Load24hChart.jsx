// components/Load24hChart.jsx
// Line chart showing hourly average load (kW) over the last 24 hours,
// overlaid with the tariff rate band so the consumer can see when
// they were consuming during expensive vs. cheap periods.

import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { mockLast24h } from "../mock/mockData";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={tooltipStyles.box}>
      <p style={tooltipStyles.label}>{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color, fontSize: 13 }}>
          {entry.name === "load"
            ? `Load: ${entry.value} kW`
            : `Tariff: Rs${entry.value}/kWh`}
        </p>
      ))}
    </div>
  );
};

export default function Load24hChart() {
  return (
    <div className="card">
      <p className="section-title">Last 24 Hours — Load vs Tariff</p>
      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart
          data={mockLast24h}
          margin={{ top: 8, right: 16, left: -10, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#2d3148" />
          <XAxis
            dataKey="hour"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: "#2d3148" }}
            interval={3}
          />
          <YAxis
            yAxisId="load"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            domain={[0, 5]}
            tickFormatter={(v) => `${v}kW`}
          />
          <YAxis
            yAxisId="tariff"
            orientation="right"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            domain={[0, 0.4]}
            tickFormatter={(v) => `Rs${v}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 12, color: "#94a3b8", paddingTop: 8 }}
          />
          {/* Tariff as background bars */}
          <Bar
            yAxisId="tariff"
            dataKey="tariff"
            name="tariff"
            fill="#3b82f6"
            opacity={0.15}
            radius={[2, 2, 0, 0]}
          />
          {/* Load as line on top */}
          <Line
            yAxisId="load"
            type="monotone"
            dataKey="load"
            name="load"
            stroke="#22c55e"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#22c55e" }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

const tooltipStyles = {
  box: {
    background: "#1e2130",
    border: "1px solid #2d3148",
    borderRadius: 8,
    padding: "10px 14px",
    fontSize: 13,
  },
  label: {
    color: "#94a3b8",
    marginBottom: 6,
    fontSize: 12,
  },
};