import { Airline } from '../types';
import { loadJson } from './loader';

const load = loadJson<Airline[]>('Airlines/airlines.json', 'airlines.json', 'AIRLINES_DATA');

export interface AirlineFilters {
  q?: string;
  iata?: string;
  icao?: string;
  country?: string;
  active?: boolean;
}

export async function listAirlines(filters: AirlineFilters): Promise<Airline[]> {
  let records = await load();
  if (filters.q) {
    const needle = filters.q.toLowerCase();
    records = records.filter((a) =>
      [a.name, a.alias, a.iata, a.icao, a.country].some((v) => v?.toLowerCase().includes(needle)),
    );
  }
  if (filters.iata) {
    const code = filters.iata.toUpperCase();
    records = records.filter((a) => a.iata?.toUpperCase() === code);
  }
  if (filters.icao) {
    const code = filters.icao.toUpperCase();
    records = records.filter((a) => a.icao?.toUpperCase() === code);
  }
  if (filters.country) {
    const needle = filters.country.toLowerCase();
    records = records.filter((a) => a.country?.toLowerCase().includes(needle));
  }
  if (filters.active !== undefined) {
    records = records.filter((a) => a.is_active === filters.active);
  }
  return [...records].sort((a, b) => a.name.localeCompare(b.name));
}

/** Lookup by IATA or ICAO code (case-insensitive). */
export async function getAirline(code: string): Promise<Airline | undefined> {
  const upper = code.trim().toUpperCase();
  const matches = (await load()).filter((a) => a.iata?.toUpperCase() === upper || a.icao?.toUpperCase() === upper);
  return matches.find((a) => a.is_active) ?? matches[0];
}

export async function getAirlineStats(): Promise<{
  total: number;
  active: number;
  inactive: number;
  byCountry: Record<string, number>;
}> {
  const records = await load();
  const byCountry: Record<string, number> = {};
  let active = 0;
  for (const airline of records) {
    if (airline.is_active) active++;
    if (airline.country) byCountry[airline.country] = (byCountry[airline.country] || 0) + 1;
  }
  return { total: records.length, active, inactive: records.length - active, byCountry };
}
