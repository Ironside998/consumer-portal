// mock/mockData.js
// Simulates what the real backend API would return.
// When you have a real backend, replace each exported object
// with an axios.get() call to the corresponding endpoint.

export const mockUser = {
  username: "consumer1",
  password: "Password1!",
  meter_id: "MTR-001",
  token: "mock.jwt.token",
};

export const mockLiveStats = {
  current_load_kw: 2.4,
  energy_today_kwh: 11.7,
  bill_today: 175.85,
  currency: "Rs",
};

export const mockTariff = {
  rate: 24,
  currency: "Rs",
  band: "Peak",
  next_band: "Standard",
  next_band_in_minutes: 47,
};

// Last 24 hours — hourly average load (kW) + tariff rate (£/kWh)
export const mockLast24h = [
  { hour: "00:00", load: 0.8, tariff: 12 },
  { hour: "01:00", load: 0.6, tariff: 12 },
  { hour: "02:00", load: 0.5, tariff: 12 },
  { hour: "03:00", load: 0.4, tariff: 12 },
  { hour: "04:00", load: 0.5, tariff: 12 },
  { hour: "05:00", load: 0.7, tariff: 12 },
  { hour: "06:00", load: 1.2, tariff: 18 },
  { hour: "07:00", load: 2.1, tariff: 18 },
  { hour: "08:00", load: 2.8, tariff: 24 },
  { hour: "09:00", load: 2.5, tariff: 24 },
  { hour: "10:00", load: 2.2, tariff: 24 },
  { hour: "11:00", load: 2.0, tariff: 24 },
  { hour: "12:00", load: 1.9, tariff: 18 },
  { hour: "13:00", load: 1.8, tariff: 18 },
  { hour: "14:00", load: 2.0, tariff: 18 },
  { hour: "15:00", load: 2.3, tariff: 18 },
  { hour: "16:00", load: 2.6, tariff: 24 },
  { hour: "17:00", load: 3.1, tariff: 24 },
  { hour: "18:00", load: 3.4, tariff: 24 },
  { hour: "19:00", load: 3.2, tariff: 24 },
  { hour: "20:00", load: 2.8, tariff: 24 },
  { hour: "21:00", load: 2.2, tariff: 18 },
  { hour: "22:00", load: 1.5, tariff: 12 },
  { hour: "23:00", load: 1.0, tariff: 12 },
];

// Last 30 days — daily energy consumption (kWh)
export const mockLast30d = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return {
    day: date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
    energy: parseFloat((8 + Math.random() * 8).toFixed(1)),
  };
});

// Tariff heatmap — 7 days x 24 hours
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const tariffByHour = (hour) => {
  if (hour >= 0 && hour < 6) return 12;
  if (hour >= 6 && hour < 8) return 18;
  if (hour >= 8 && hour < 12) return 24;
  if (hour >= 12 && hour < 16) return 18;
  if (hour >= 16 && hour < 21) return 24;
  return 0.12;
};

export const mockTariffHeatmap = days.map((day) => ({
  day,
  hours: Array.from({ length: 24 }, (_, h) => ({
    hour: h,
    rate: tariffByHour(h),
  })),
}));

// AI Insights
export const mockInsights = [
  {
    id: 1,
    timestamp: "2025-06-18T08:00:00Z",
    type: "peak_usage",
    message:
      "It looks like a significant portion of your energy use—about 47%—is happening during peak tariff hours (typically 08:00–12:00 and 16:00–21:00). Shifting activities like laundry, dishwashing, and EV charging to off-peak periods (currently 22:00–06:00) could reduce your weekly bill by an estimated Rs23.20.",
    icon: "⚡",
  },
  {
    id: 2,
    timestamp: "2025-06-18T08:00:00Z",
    type: "renewable_surplus",
    message:
      "The system is expecting good renewable generation between 11:00 and 15:00 today. This is a great time to run your high-power appliances—your energy will be drawing from the cleanest and cheapest available source during these hours.",
    icon: "🌱",
  },
  {
    id: 3,
    timestamp: "2025-06-17T08:00:00Z",
    type: "trend_up",
    message:
      "Your electricity consumption has been increasing over the past week, rising by approximately 8.3%. If this trend continues, your monthly bill is projected to reach Rs506.40. You may want to review which appliances are contributing to this increase.",
    icon: "📈",
  },
];