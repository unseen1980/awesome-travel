import { Aircraft } from '../types';
import { loadJson } from './loader';

const load = loadJson<Aircraft[]>('Aircrafts/planes.json', 'planes.json', 'AIRCRAFT_DATA');

export async function listAircraft(q?: string): Promise<Aircraft[]> {
  let records = await load();
  if (q) {
    const needle = q.toLowerCase();
    records = records.filter((a) => a.code.toLowerCase().includes(needle) || a.name.toLowerCase().includes(needle));
  }
  return [...records].sort((a, b) => a.code.localeCompare(b.code));
}

export async function getAircraft(code: string): Promise<Aircraft | undefined> {
  return (await load()).find((a) => a.code.toUpperCase() === code.trim().toUpperCase());
}
