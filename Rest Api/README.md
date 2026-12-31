# awesome-travel API

The API serves the bundled [datasets](../datasets.json). Check [source and license notes](../DATA.md) before reuse.
Data loads on first request and stays in memory. The production build copies snapshots and notices to `dist/data/`.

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
| `GET /api/stats` | Record counts for every dataset |
| `GET /api/airports` | All airports as an IATA-keyed map; add query params to search/filter/paginate |
| `GET /api/airports/:code` | Single airport by IATA code (case-insensitive) |
| `GET /api/airports/nearest?lat=&lng=` | Nearest airport to given coordinates, with `distanceKm` |
| `GET /api/airports/stats` | Airport counts by continent and type |
| `GET /api/airlines` | All airlines; `?q`, `?iata`, `?icao`, `?country`, `?active`, `?limit`, `?offset` |
| `GET /api/airlines/:code` | Single airline by IATA or ICAO code |
| `GET /api/airlines/stats` | Airline counts by country and activity |
| `GET /api/aircraft` | All aircraft types; `?q`, `?limit`, `?offset` |
| `GET /api/aircraft/:code` | Single aircraft by code (e.g. `738`) |
| `GET /api/countries` | Countries in 14 languages; `?q`, `?lang`, `?limit`, `?offset` |
| `GET /api/countries/:name?lang=en` | Single country by name in the given language |
| `GET /api/datasets` | Bundled file versions, counts, update dates, sources and licenses |
| `GET /api/routes/nonstop` | WhatFliesWhere snapshot, always paginated. Optional `from`, `to`, `limit`, `offset`. Includes attribution in `dataset`. [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) |
| `GET /api/routes` | Historical airline records from July 2016; `?from`, `?to`, `?airline`, `?codeshare`, `?limit`, `?offset` |
| `GET /api/routes/stats` | Route counts (total, distinct airlines, distinct pairs) |
| `GET /api/cities` | All cities; `?q`, `?country_code`, `?time_zone`, `?limit`, `?offset` |
| `GET /api/cities/:code` | Single city by code (e.g. `AAL`) |
| `GET /api/cities/nearest?lat=&lng=` | Nearest city to given coordinates, with `distanceKm` |
| `GET /api/alliances` | All airline alliances; `?q`, `?limit`, `?offset` |
| `GET /api/alliances/:name` | Single alliance by name (e.g. `Star%20Alliance`) |
| `GET /api/alliances/airline/:code` | Alliance an airline IATA code belongs to |

Except for the nonstop snapshot, every list returns the full dataset when called without query params, and
`{ "data": [...], "total": ..., "limit": ..., "offset": ... }` once any
filter/pagination param is present. `limit` defaults to 50 (max 200);
`offset` defaults to 0.

### Examples

```sh
# Airlines by IATA code / activity
curl 'http://localhost:3000/api/airlines?iata=BA&active=true'

# Routes between two airports
curl 'http://localhost:3000/api/routes/nonstop?from=LHR&to=JFK'
curl 'http://localhost:3000/api/routes?from=LHR&to=JFK&limit=5'

# A country looked up in German
curl 'http://localhost:3000/api/countries/Griechenland?lang=de'

# Which alliance is Lufthansa in?
curl http://localhost:3000/api/alliances/airline/LH
```

## Airports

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

## Snapshot semantics

[WhatFliesWhere](https://whatflieswhere.com/data/routes) pairs include upcoming service. A missing pair does not rule out seasonal flights. Distances are in kilometers. We removed coordinates, shortened keys and converted the CSV to JSON. Commercial deployments should exclude this dataset unless separately licensed.

`/api/stats` retains its original seven counts. `/api/datasets` describes bundled files only. If you override data paths, supply a matching `DATASET_MANIFEST` and `NONSTOP_DATA` for the new route feed. Airport results marked `historical` are excluded from nearest searches. Unknown elevation and missing dialing prefixes are null. A city with `code_type: "airport"` uses the airport identifier for its municipality.
