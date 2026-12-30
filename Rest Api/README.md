# awesome-travel Airports API

A small, dependency-light REST API over a dataset of **8,904 airports** (name,
coordinates, elevation, continent, municipality), keyed by IATA code.
The dataset is loaded once at startup, so lookups are served from memory.

## Quick start

```sh
npm install
npm run dev        # development server (ts-node), port 3000
```

Or build for production:

```sh
npm run build      # compiles TypeScript to dist/
npm start          # runs node dist/index.js
```

Set the port with `PORT=8080 npm start` (default `3000`).

Run the tests with `npm test`.

## Endpoints

| Endpoint | Description |
| --- | --- |
| `GET /` | API index (lists endpoints) |
| `GET /health` | Health check: `{ "status": "ok" }` |
| `GET /api/airports` | All airports as an IATA-keyed map; add query params to search/filter/paginate |
| `GET /api/airports/:code` | Single airport by IATA code (case-insensitive) |
| `GET /api/airports/nearest?lat=&lng=` | Nearest airport to given coordinates, with `distanceKm` |
| `GET /api/airports/stats` | Counts by continent and type |

### List: search, filter, pagination

```sh
# Search by name or IATA code (case-insensitive)
curl 'http://localhost:3000/api/airports?q=heathrow&limit=5'

# Filter by continent / type, paginate
curl 'http://localhost:3000/api/airports?continent=EU&type=large_airport&limit=10&offset=0'
```

With query params the response is:

```json
{ "data": [ { "iata": "LHR", "name": "London Heathrow Airport", "latitude_deg": 51.47, "longitude_deg": -0.45, "elevation_ft": 25, "continent": "EU", "municipality": "London", "type": "large_airport" } ], "total": 1, "limit": 5, "offset": 0 }
```

`limit` defaults to 50 (max 200); `offset` defaults to 0. Without query
params, `GET /api/airports` returns the full IATA-keyed map (backwards
compatible) — clients should prefer the paginated form.

### Single airport

```sh
curl http://localhost:3000/api/airports/LHR
```

Unknown codes return `404` with `{ "error": "Airport with IATA code \"ZZZ\" not found" }`.

### Nearest airport

```sh
curl 'http://localhost:3000/api/airports/nearest?lat=51.47&lng=-0.45'
```

Returns `{ "airport": { ... }, "distanceKm": 0.5 }` (haversine distance).

## Fields

| Field | Meaning |
| --- | --- |
| `iata` | IATA airport code (3 letters) |
| `name` | Airport name |
| `latitude_deg` / `longitude_deg` | WGS84 coordinates |
| `elevation_ft` | Elevation in feet |
| `continent` | `AF`, `AN`, `AS`, `EU`, `NA`, `OC`, `SA` |
| `municipality` | City served (may be `0` when unknown) |
| `type` | `large_airport`, `medium_airport`, `small_airport`, `heliport`, `seaplane_base`, `closed` |
