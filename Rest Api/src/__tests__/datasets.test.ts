import request from 'supertest';
import createApp from '../app';

const app = createApp();
const manifest = require('../../../datasets.json');

describe('GET /api/airlines', () => {
  it('returns the full dataset without query params', async () => {
    const res = await request(app).get('/api/airlines');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(manifest.airlines.count);
  });

  it('searches and filters, then paginates', async () => {
    const res = await request(app).get('/api/airlines?q=British Airways&limit=5');
    expect(res.status).toBe(200);
    expect(res.body.total).toBeGreaterThanOrEqual(1);
    expect(res.body.data[0]).toHaveProperty('iata', 'BA');
  });

  it('filters by IATA code and activity', async () => {
    const res = await request(app).get('/api/airlines?iata=BA&active=true');
    expect(res.status).toBe(200);
    expect(res.body.data.every((a: any) => a.iata === 'BA' && a.is_active)).toBe(true);
  });

  it('returns a single airline by IATA or ICAO code', async () => {
    const byIata = await request(app).get('/api/airlines/ba');
    expect(byIata.status).toBe(200);
    expect(byIata.body.name).toContain('British Airways');
    const byIcao = await request(app).get('/api/airlines/BAW');
    expect(byIcao.status).toBe(200);
    expect(byIcao.body.icao).toBe('BAW');
  });

  it('returns a JSON 404 for an unknown code', async () => {
    const res = await request(app).get('/api/airlines/0');
    expect(res.status).toBe(404);
  });

  it('returns stats', async () => {
    const res = await request(app).get('/api/airlines/stats');
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(manifest.airlines.count);
    expect(res.body.active + res.body.inactive).toBe(manifest.airlines.count);
  });
});

describe('GET /api/aircraft', () => {
  it('looks up a type by code', async () => {
    const res = await request(app).get('/api/aircraft/738');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('code', '738');
    expect(res.body).toHaveProperty('name');
  });

  it('searches by name', async () => {
    const res = await request(app).get('/api/aircraft?q=A320&limit=5');
    expect(res.status).toBe(200);
    expect(res.body.total).toBeGreaterThanOrEqual(1);
    expect(res.body.data[0].name).toContain('A320');
  });
});

describe('GET /api/countries', () => {
  it('looks up a country by English name', async () => {
    const res = await request(app).get('/api/countries/Greece');
    expect(res.status).toBe(200);
    expect(res.body.en).toBe('Greece');
    expect(res.body.de).toBe('Griechenland');
  });

  it('looks up a country by name in another language', async () => {
    const res = await request(app).get('/api/countries/Griechenland?lang=de');
    expect(res.status).toBe(200);
    expect(res.body.en).toBe('Greece');
  });

  it('searches across languages', async () => {
    const res = await request(app).get('/api/countries?q=Griechenland');
    expect(res.status).toBe(200);
    expect(res.body.total).toBeGreaterThanOrEqual(1);
  });
});

describe('GET /api/routes', () => {
  it('finds routes between two airports', async () => {
    const res = await request(app).get('/api/routes?from=LHR&to=JFK&limit=5');
    expect(res.status).toBe(200);
    expect(res.body.total).toBeGreaterThanOrEqual(1);
    expect(res.body.data.every((r: any) => r.departure_airport_iata === 'LHR' && r.arrival_airport_iata === 'JFK')).toBe(true);
  });

  it('filters by airline', async () => {
    const res = await request(app).get('/api/routes?airline=BA&limit=5');
    expect(res.status).toBe(200);
    expect(res.body.data.every((r: any) => r.airline_iata === 'BA')).toBe(true);
  });

  it('returns stats', async () => {
    const res = await request(app).get('/api/routes/stats');
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(64964);
    expect(res.body.distinctPairs).toBeGreaterThan(0);
  });
});

describe('GET /api/cities', () => {
  it('returns a single city by code', async () => {
    const res = await request(app).get('/api/cities/aal');
    expect(res.status).toBe(200);
    expect(res.body.code).toBe('AAL');
    expect(res.body.name).toBe('Aalborg');
  });

  it('filters by country code', async () => {
    const res = await request(app).get('/api/cities?country_code=DK&limit=5');
    expect(res.status).toBe(200);
    expect(res.body.data.every((c: any) => c.country_code === 'DK')).toBe(true);
  });

  it('finds the nearest city', async () => {
    const res = await request(app).get('/api/cities/nearest?lat=57.0288&lng=9.9178');
    expect(res.status).toBe(200);
    expect(res.body.city.code).toBe('AAL');
    expect(res.body.distanceKm).toBeLessThan(1);
  });
});

describe('GET /api/alliances', () => {
  it('returns the merged alliances', async () => {
    const res = await request(app).get('/api/alliances');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(4);
    expect(res.body.find((a: any) => a.name === 'Star Alliance').airlines).toContain('LH');
  });

  it('looks up the alliance for an airline code', async () => {
    const res = await request(app).get('/api/alliances/airline/LH');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Star Alliance');
  });
});

describe('GET /api/stats', () => {
  it('reports counts for every dataset', async () => {
    const res = await request(app).get('/api/stats');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      airports: manifest.airports.count,
      airlines: manifest.airlines.count,
      aircraft: manifest.aircraft.count,
      countries: manifest.countries.count,
      routes: 64964,
      cities: manifest.cities.count,
      alliances: 4,
    });
  });
});

describe('dataset releases', () => {
  it('keeps archive codes and serves current airport, aircraft, city and country records', async () => {
    for (const [url, key, value] of [
      ['airports/isl', 'continent', 'EU'], ['airports/TXL', 'historical', true], ['airports/PKX', 'iata', 'PKX'],
      ['aircraft/7M8', 'code', '7M8'], ['cities/IEV', 'name', 'Kyiv'],
      ['countries/Eswatini', 'tel', 268], ['airlines/AZ', 'name', 'ITA Airways'],
      ['alliances/airline/SK', 'name', 'SkyTeam'],
    ] as const) {
      const res = await request(app).get('/api/' + url).expect(200);
      expect(res.body[key]).toBe(value);
    }
  });

  it('separates dated nonstop pairs from historical airline records', async () => {
    const { body } = await request(app).get('/api/routes/nonstop?from=lhr&to=jfk').expect(200);
    expect(body.total).toBe(1);
    expect(body.data[0]).toMatchObject({ from: 'LHR', to: 'JFK', distance_km: expect.any(Number) });
    expect(body.dataset.license).toBe('CC BY-NC 4.0');
    expect(body.dataset.asOf).toMatch(/^20\d\d-\d\d-\d\d$/);
    expect(body.dataset.source).toBe('https://whatflieswhere.com/data/routes');
    await request(app).get('/api/routes/nonstop?airline=BA').expect(400);
    await request(app).get('/api/routes/nonstop?from=JFK1').expect(400);
    await request(app).get('/api/routes/nonstop?limit=201').expect(400);
    const meta = await request(app).get('/api/datasets').expect(200);
    expect(meta.body.nonstop).toEqual(body.dataset);
    expect(meta.body.routes.historical).toBe(true);
  });
});
