import { City } from '../types';
import { loadJson } from './loader';

const load = loadJson<City[]>('Cities/cities.json', 'cities.json', 'CITIES_DATA');

export interface CityFilters {
  q?: string;
  countryCode?: string;
  timeZone?: string;
}

export async function listCities(filters: CityFilters): Promise<City[]> {
  let records = await load();
  if (filters.q) {
    const needle = filters.q.toLowerCase();
    records = records.filter(
      (c) => c.name.toLowerCase().includes(needle) || c.code.toLowerCase().includes(needle),
    );
  }
  if (filters.countryCode) {
    const code = filters.countryCode.toUpperCase();
    records = records.filter((c) => c.country_code.toUpperCase() === code);
  }
  if (filters.timeZone) {
    records = records.filter((c) => c.time_zone === filters.timeZone);
  }
  return [...records].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getCity(code: string): Promise<City | undefined> {
  return (await load()).find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
}

export async function nearestCity(
  lat: number,
  lng: number,
): Promise<{ city: City; distanceKm: number } | null> {
  let best: { city: City; distanceKm: number } | null = null;
  for (const city of await load()) {
    if (!city.coordinates) continue;
    const distanceKm = haversineKm(lat, lng, city.coordinates.lat, city.coordinates.lon);
    if (!best || distanceKm < best.distanceKm) best = { city, distanceKm };
  }
  return best;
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
