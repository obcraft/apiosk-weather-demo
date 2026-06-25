import express from "express";
import { currentWeather, forecasts, alerts, nextAlertId } from "./data.js";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Helper: normalize a city slug like "New York" -> "nyc" lookups stay simple.
const key = (city) => String(city || "").trim().toLowerCase();

// 1. GET /weather/:city — current weather for a city.
app.get("/weather/:city", (req, res) => {
  const data = currentWeather[key(req.params.city)];
  if (!data) return res.status(404).json({ error: "City not found" });
  res.json(data);
});

// 2. GET /forecast/:city — multi-day forecast for a city.
app.get("/forecast/:city", (req, res) => {
  const data = forecasts[key(req.params.city)];
  if (!data) return res.status(404).json({ error: "City not found" });
  res.json({ city: req.params.city, days: data });
});

// 3. POST /alerts — create a new weather alert.
app.post("/alerts", (req, res) => {
  const { city, type, severity = "low" } = req.body || {};
  if (!city || !type) {
    return res.status(400).json({ error: "city and type are required" });
  }
  const alert = { id: nextAlertId(), city, type, severity, active: true };
  alerts.push(alert);
  res.status(201).json(alert);
});

// 4. PUT /alerts/:id — replace/update an existing alert.
app.put("/alerts/:id", (req, res) => {
  const id = Number(req.params.id);
  const alert = alerts.find((a) => a.id === id);
  if (!alert) return res.status(404).json({ error: "Alert not found" });

  const { city, type, severity, active } = req.body || {};
  if (city !== undefined) alert.city = city;
  if (type !== undefined) alert.type = type;
  if (severity !== undefined) alert.severity = severity;
  if (active !== undefined) alert.active = active;
  res.json(alert);
});

// 5. DELETE /alerts/:id — remove an alert.
app.delete("/alerts/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = alerts.findIndex((a) => a.id === id);
  if (idx === -1) return res.status(404).json({ error: "Alert not found" });
  const [removed] = alerts.splice(idx, 1);
  res.json({ deleted: removed });
});

// Tiny index so hitting "/" lists what's available.
app.get("/", (_req, res) => {
  res.json({
    name: "weather-api",
    endpoints: [
      "GET    /weather/:city",
      "GET    /forecast/:city",
      "POST   /alerts",
      "PUT    /alerts/:id",
      "DELETE /alerts/:id",
    ],
    cities: ["london", "tokyo", "nyc"],
  });
});

app.listen(PORT, () => {
  console.log(`weather-api listening on http://localhost:${PORT}`);
});
