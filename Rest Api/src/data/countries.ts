import { CountryNames } from '../types';
import { loadJson } from './loader';

const load = loadJson<CountryNames[]>('Countries/240_countries_in_14_languages.json', 'countries.json', 'COUNTRIES_DATA');

export interface CountryFilters {
  q?: string;
  /** Restrict the search to this language code (e.g. 'de'); otherwise all languages are searched. */
  lang?: string;
}

export async function listCountries(filters: CountryFilters): Promise<CountryNames[]> {
  let records = await load();
  if (filters.q) {
    const needle = filters.q.toLowerCase();
    records = records.filter((c) => {
      const values = filters.lang ? [c[filters.lang]] : Object.values(c);
      return values.some((v) => v !== undefined && v !== null && String(v).toLowerCase().includes(needle));
    });
  }
  return records;
}

/** Lookup by name in the given language (default: English). */
export async function getCountry(name: string, lang = 'en'): Promise<CountryNames | undefined> {
  const needle = name.trim().toLowerCase();
  return (await load()).find((c) => String(c[lang]).toLowerCase() === needle);
}
