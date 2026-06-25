// In-memory dummy data. Resets every time the server restarts.

export const currentWeather = {
  london: { city: "London", temp: 14, condition: "Cloudy", humidity: 78, wind: 12 },
  tokyo: { city: "Tokyo", temp: 27, condition: "Sunny", humidity: 55, wind: 8 },
  nyc: { city: "New York", temp: 21, condition: "Partly Cloudy", humidity: 60, wind: 15 },
};

export const forecasts = {
  london: [
    { day: "Mon", high: 16, low: 9, condition: "Rain" },
    { day: "Tue", high: 18, low: 11, condition: "Cloudy" },
    { day: "Wed", high: 20, low: 12, condition: "Sunny" },
  ],
  tokyo: [
    { day: "Mon", high: 29, low: 22, condition: "Sunny" },
    { day: "Tue", high: 30, low: 23, condition: "Sunny" },
    { day: "Wed", high: 28, low: 21, condition: "Thunderstorm" },
  ],
  nyc: [
    { day: "Mon", high: 23, low: 15, condition: "Sunny" },
    { day: "Tue", high: 22, low: 14, condition: "Windy" },
    { day: "Wed", high: 19, low: 12, condition: "Rain" },
  ],
};

// Mutable collection used by POST / PUT / DELETE.
export let alerts = [
  { id: 1, city: "London", type: "Flood Warning", severity: "moderate", active: true },
  { id: 2, city: "Tokyo", type: "Heat Advisory", severity: "high", active: true },
];

export function nextAlertId() {
  return alerts.length ? Math.max(...alerts.map((a) => a.id)) + 1 : 1;
}
