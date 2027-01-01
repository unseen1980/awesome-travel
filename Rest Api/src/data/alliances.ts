import { Alliance } from '../types';
import { loadJson } from './loader';

const load = loadJson<Alliance[]>('Alliances/airlines_alliances.json', 'airlines_alliances.json', 'ALLIANCES_DATA');

export async function listAlliances(q?: string): Promise<Alliance[]> {
  let records = await load();
  if (q) {
    const needle = q.toLowerCase();
    records = records.filter((a) => a.name.toLowerCase().includes(needle));
  }
  return records;
}

export async function getAlliance(name: string): Promise<Alliance | undefined> {
  const needle = name.trim().toLowerCase();
  return (await load()).find((a) => a.name.toLowerCase() === needle);
}

/** Which alliance (if any) an airline IATA code belongs to. */
export async function getAllianceForAirline(code: string): Promise<Alliance | undefined> {
  const upper = code.trim().toUpperCase();
  return (await load()).find((a) => a.airlines.includes(upper));
}
