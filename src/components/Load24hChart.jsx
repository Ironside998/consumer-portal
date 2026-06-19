// components/Load24hChart.jsx
import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer, ComposedChart, Line, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import api from "../api/axiosInstance";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={tooltipStyles.box}>
      <p style={tooltipStyles.label}>{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color, fontSize: 13 }}>
          {entry.name === "load" ? `Load: ${entry.value} kW` : `Tariff: ₹${entry.value}/kWh`}
        </p>
      ))}
    </div>
  );
};

export default function Load24hChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/consumer/last24h")
      .then((res) => setData(res.data.data))
      .catch((err) => console.error("Failed to fetch 24h data:", err));
  }, []);

  return (
    <div className="card">
      <p className="section-title">Last 24 Hours — Load vs Tariff</p>
      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart data={data} margin={{ top: 8, right: 16, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2d3148" />
          <XAxis dataKey="hour" tick={{ fill: "#94a3b8", fontSize: 11 }} tickLine={false} axisLine={{ stroke: "#2d3148" }} interval={3} />
          <YAxis yAxisId="load" tick={{ fill: "#94a3b8", fontSize: 11 }} tickLine={false} axisLine={false} domain={[0, 5]} tickFormatter={(v) => `${v}kW`} />
          <YAxis yAxisId="tariff" orientation="right" tick={{ fill: "#94a3b8", fontSize: 11 }} tickLine={false} axisLine={false} domain={[0, 0.4]} tickFormatter={(v) => `₹${v}`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 12, color: "#94a3b8", paddingTop: 8 }} />
          <Bar yAxisId="tariff" dataKey="tariff" name="tariff" fill="#3b82f6" opacity={0.15} radius={[2, 2, 0, 0]} />
          <Line yAxisId="load" type="monotone" dataKey="load" name="load" stroke="#22c55e" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: "#22c55e" }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

const tooltipStyles = {
  box: { background: "#1e2130", border: "1px solid #2d3148", borderRadius: 8, padding: "10px 14px", fontSize: 13 },
  label: { color: "#94a3b8", marginBottom: 6, fontSize: 12 },
};