import { Route } from '../types';
import { loadJson } from './loader';

const load = loadJson<Route[]>('Routes/routes.json', 'routes.json', 'ROUTES_DATA');

export interface RouteFilters {
  /** Departure airport IATA code. */
  from?: string;
  /** Arrival airport IATA code. */
  to?: string;
  /** Airline IATA or ICAO code. */
  airline?: string;
  codeshare?: boolean;
}

export async function listRoutes(filters: RouteFilters): Promise<Route[]> {
  let records = await load();
  if (filters.from) {
    const code = filters.from.toUpperCase();
    records = records.filter((r) => r.departure_airport_iata?.toUpperCase() === code);
  }
  if (filters.to) {
    const code = filters.to.toUpperCase();
    records = records.filter((r) => r.arrival_airport_iata?.toUpperCase() === code);
  }
  if (filters.airline) {
    const code = filters.airline.toUpperCase();
    records = records.filter((r) => r.airline_iata?.toUpperCase() === code || r.airline_icao?.toUpperCase() === code);
  }
  if (filters.codeshare !== undefined) {
    records = records.filter((r) => r.codeshare === filters.codeshare);
  }
  return records;
}

export async function getRouteStats(): Promise<{
  total: number;
  distinctAirlines: number;
  distinctPairs: number;
}> {
  const records = await load();
  const airlines = new Set<string>();
  const pairs = new Set<string>();
  for (const r of records) {
    if (r.airline_iata) airlines.add(r.airline_iata);
    if (r.airline_icao) airlines.add(r.airline_icao);
    pairs.add(`${r.departure_airport_iata ?? r.departure_airport_icao}->${r.arrival_airport_iata ?? r.arrival_airport_icao}`);
  }
  return { total: records.length, distinctAirlines: airlines.size, distinctPairs: pairs.size };
}
