import { Airport, AirportRecord, AirportStats } from '../types';
import { loadJson } from './loader';

const loadRaw = loadJson<Record<string, Airport>>('Airports/airports_by_IATA.json', 'airports_by_IATA.json', 'AIRPORTS_DATA');

let cache: Map<string, AirportRecord> | null = null;

async function load(): Promise<Map<string, AirportRecord>> {
  if (cache) return cache;
  const parsed = await loadRaw();
  cache = new Map(
    Object.entries(parsed).map(([iata, airport]) => [
      // Historical "isl" (Venezuela) must not shadow current ISL (Türkiye).
      iata,
      { ...airport, iata },
    ]),
  );
  return cache;
}

export async function getAirport(code: string): Promise<AirportRecord | undefined> {
  const airports = await load();
  return airports.get(code.trim().toUpperCase());
}

export interface ListFilters {
  q?: string;
  continent?: string;
  type?: string;
}

export async function listAirports(filters: ListFilters): Promise<AirportRecord[]> {
  const airports = await load();
  let records = [...airports.values()];
  if (filters.q) {
    const needle = filters.q.toLowerCase();
    records = records.filter(
      (a) => a.name.toLowerCase().includes(needle) || a.iata.toLowerCase().includes(needle),
    );
  }
  if (filters.continent) {
    const continent = filters.continent.toUpperCase();
    records = records.filter((a) => a.continent.toUpperCase() === continent);
  }
  if (filters.type) {
    const type = filters.type.toLowerCase();
    records = records.filter((a) => a.type.toLowerCase() === type);
  }
  return records.sort((a, b) => a.iata.localeCompare(b.iata));
}

export async function nearestAirport(
  lat: number,
  lng: number,
): Promise<{ airport: AirportRecord; distanceKm: number } | null> {
  const airports = await load();
  let best: { airport: AirportRecord; distanceKm: number } | null = null;
  for (const airport of airports.values()) {
    if (airport.historical) continue;
    const distanceKm = haversineKm(lat, lng, airport.latitude_deg, airport.longitude_deg);
    if (!best || distanceKm < best.distanceKm) {
      best = { airport, distanceKm };
    }
  }
  return best;
}

export async function getStats(): Promise<AirportStats> {
  const airports = await load();
  const byContinent: Record<string, number> = {};
  const byType: Record<string, number> = {};
  for (const airport of airports.values()) {
    byContinent[airport.continent] = (byContinent[airport.continent] || 0) + 1;
    byType[airport.type] = (byType[airport.type] || 0) + 1;
  }
  return { total: airports.size, byContinent, byType };
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}
