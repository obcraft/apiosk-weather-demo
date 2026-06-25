# 🌦️ weather-api

A tiny Express weather API serving **dummy data**. No API key, no database — state lives in memory and resets on restart. Built as a scaffold/demo.

## Run

```bash
npm install
npm start          # or: npm run dev  (auto-reload)
```

Server starts on `http://localhost:3000`.

## Endpoints

| # | Method   | Slug              | Description                  |
|---|----------|-------------------|------------------------------|
| 1 | `GET`    | `/weather/:city`  | Current weather for a city   |
| 2 | `GET`    | `/forecast/:city` | Multi-day forecast           |
| 3 | `POST`   | `/alerts`         | Create a weather alert       |
| 4 | `PUT`    | `/alerts/:id`     | Update an existing alert     |
| 5 | `DELETE` | `/alerts/:id`     | Delete an alert              |

Known cities: `london`, `tokyo`, `nyc`.

## Examples

```bash
# Current weather
curl http://localhost:3000/weather/london

# Forecast
curl http://localhost:3000/forecast/tokyo

# Create an alert
curl -X POST http://localhost:3000/alerts \
  -H "Content-Type: application/json" \
  -d '{"city":"New York","type":"Storm Warning","severity":"high"}'

# Update an alert
curl -X PUT http://localhost:3000/alerts/1 \
  -H "Content-Type: application/json" \
  -d '{"active":false}'

# Delete an alert
curl -X DELETE http://localhost:3000/alerts/2
```
