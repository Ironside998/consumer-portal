// components/Load30dChart.jsx
import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer, ComposedChart, Bar, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import api from "../api/axiosInstance";

function computeTrend(data) {
  const n = data.length;
  if (n === 0) return [];
  const sumX = data.reduce((acc, _, i) => acc + i, 0);
  const sumY = data.reduce((acc, d) => acc + d.energy, 0);
  const sumXY = data.reduce((acc, d, i) => acc + i * d.energy, 0);
  const sumX2 = data.reduce((acc, _, i) => acc + i * i, 0);
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  return data.map((d, i) => ({ ...d, trend: parseFloat((slope * i + intercept).toFixed(2)) }));
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={tooltipStyles.box}>
      <p style={tooltipStyles.label}>{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color, fontSize: 13 }}>
          {entry.name === "energy" ? `Energy: ${entry.value} kWh` : `Trend: ${entry.value} kWh`}
        </p>
      ))}
    </div>
  );
};

export default function Load30dChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/consumer/last30d")
      .then((res) => setData(computeTrend(res.data.data)))
      .catch((err) => console.error("Failed to fetch 30d data:", err));
  }, []);

  return (
    <div className="card">
      <p className="section-title">Last 30 Days — Daily Energy Consumption</p>
      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart data={data} margin={{ top: 8, right: 16, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2d3148" />
          <XAxis dataKey="day" tick={{ fill: "#94a3b8", fontSize: 10 }} tickLine={false} axisLine={{ stroke: "#2d3148" }} interval={4} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} tickLine={false} axisLine={false} domain={[0, 20]} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 12, color: "#94a3b8", paddingTop: 8 }} />
          <Bar dataKey="energy" name="energy" fill="#3b82f6" opacity={0.8} radius={[3, 3, 0, 0]} />
          <Line type="monotone" dataKey="trend" name="trend" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="5 3" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

const tooltipStyles = {
  box: { background: "#1e2130", border: "1px solid #2d3148", borderRadius: 8, padding: "10px 14px", fontSize: 13 },
  label: { color: "#94a3b8", marginBottom: 6, fontSize: 12 },
};