export interface Airport {
  type: string;
  name: string;
  latitude_deg: number;
  longitude_deg: number;
  elevation_ft: number;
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
