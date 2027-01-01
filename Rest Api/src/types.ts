export interface Airport {
  type: string;
  name: string;
  latitude_deg: number;
  longitude_deg: number;
  elevation_ft: number | null;
  historical?: boolean;
  continent: string;
  municipality: string | number;
}

export interface AirportRecord extends Airport {
  iata: string;
}

export interface AirportStats {
  total: number;
  byContinent: Record<string, number>;
  byType: Record<string, number>;
}

export interface Airline {
  name: string;
  alias: string | null;
  iata: string | null;
  icao: string | null;
  callsign: string | null;
  country: string | null;
  is_active: boolean;
}

export interface Aircraft {
  code: string;
  name: string;
}

/** Country names keyed by language code, e.g. { en: 'Greece', de: 'Griechenland', ... },
 * plus a numeric `tel` dialing code. */
export type CountryNames = Record<string, string | number | null>;

export interface Route {
  airline_iata: string | null;
  airline_icao: string | null;
  departure_airport_iata: string | null;
  departure_airport_icao: string | null;
  arrival_airport_iata: string | null;
  arrival_airport_icao: string | null;
  codeshare: boolean;
  transfers: number;
  planes: string[];
}

export interface City {
  code: string;
  name: string;
  coordinates: { lon: number; lat: number } | null;
  time_zone: string;
  name_translations: Record<string, string>;
  country_code: string;
  code_type?: 'airport';
}

export interface Alliance {
  name: string;
  airlines: string[];
}
