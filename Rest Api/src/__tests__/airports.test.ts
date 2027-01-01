import request from 'supertest';
import createApp from '../app';

const app = createApp();
const manifest = require('../../../datasets.json');

describe('GET /api/airports', () => {
  it('returns the full IATA-keyed map without query params', async () => {
    const res = await request(app).get('/api/airports');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('AAA');
    expect(res.body.AAA).toHaveProperty('name');
  });

  it('searches by name with ?q and paginates', async () => {
    const res = await request(app).get('/api/airports?q=Heathrow&limit=5');
    expect(res.status).toBe(200);
    expect(res.body.total).toBeGreaterThanOrEqual(1);
    expect(res.body.data.length).toBeLessThanOrEqual(5);
    expect(res.body.data[0]).toHaveProperty('iata', 'LHR');
  });

  it('filters by continent and type', async () => {
    const res = await request(app).get('/api/airports?continent=EU&type=large_airport&limit=5');
    expect(res.status).toBe(200);
    expect(res.body.data.every((a: any) => a.continent === 'EU' && a.type === 'large_airport')).toBe(true);
  });

  it('rejects an invalid limit', async () => {
    const res = await request(app).get('/api/airports?limit=0');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});

describe('GET /api/airports/:code', () => {
  it('returns a single airport, case-insensitively', async () => {
    const res = await request(app).get('/api/airports/lhr');
    expect(res.status).toBe(200);
    expect(res.body.iata).toBe('LHR');
    expect(res.body.name).toContain('Heathrow');
  });

  it('returns a JSON 404 for an unknown code', async () => {
    const res = await request(app).get('/api/airports/ZZZ');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});

describe('GET /api/airports/nearest', () => {
  it('finds the nearest airport to London', async () => {
    const res = await request(app).get('/api/airports/nearest?lat=51.47&lng=-0.45');
    expect(res.status).toBe(200);
    expect(res.body.airport.iata).toBe('LHR');
    expect(res.body.distanceKm).toBeLessThan(10);
  });

  it('validates coordinates', async () => {
    const res = await request(app).get('/api/airports/nearest?lat=999&lng=0');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/airports/stats and /health', () => {
  it('returns stats totalling all airports', async () => {
    const res = await request(app).get('/api/airports/stats');
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(manifest.airports.count);
    expect(res.body.byContinent).toHaveProperty('EU');
  });

  it('health check', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('unknown routes return JSON 404', async () => {
    const res = await request(app).get('/nope');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Not found' });
  });
});
