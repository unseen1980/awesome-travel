import express, { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import airportRouter from './routes/airports';
import airlineRouter from './routes/airlines';
import aircraftRouter from './routes/aircraft';
import countryRouter from './routes/countries';
import routeRouter from './routes/routes';
import cityRouter from './routes/cities';
import allianceRouter from './routes/alliances';
import { datasets } from './data/datasets';
import statsRouter from './routes/stats';

export function createApp() {
  const app = express();
  app.use(morgan('dev'));
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  app.use(cookieParser());

  app.use((req: Request, res: Response, next: NextFunction) => {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }
    next();
  });

  app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.get('/', (_req: Request, res: Response) => {
    res.json({
      name: 'awesome-travel API',
      description: 'REST API over the awesome-travel datasets. Lists return the full dataset without query params, or { data, total, limit, offset } with any filter/pagination param (limit defaults to 50, max 200).',
      endpoints: {
        'GET /api/airports': 'All airports (IATA-keyed map); supports ?q, ?continent, ?type, ?limit, ?offset',
        'GET /api/airports/:code': 'Single airport by IATA code (e.g. /api/airports/LHR)',
        'GET /api/airports/nearest?lat=&lng=': 'Nearest airport to given coordinates',
        'GET /api/airports/stats': 'Airport counts by continent and type',
        'GET /api/airlines': 'All airlines; supports ?q, ?iata, ?icao, ?country, ?active, ?limit, ?offset',
        'GET /api/airlines/:code': 'Single airline by IATA or ICAO code (e.g. /api/airlines/BA)',
        'GET /api/airlines/stats': 'Airline counts by country and activity',
        'GET /api/aircraft': 'All aircraft types; supports ?q, ?limit, ?offset',
        'GET /api/aircraft/:code': 'Single aircraft by code (e.g. /api/aircraft/738)',
        'GET /api/countries': 'Countries in 14 languages; supports ?q, ?lang, ?limit, ?offset',
        'GET /api/countries/:name?lang=en': 'Single country by name in the given language',
        'GET /api/datasets': 'Bundled dataset versions, dates, counts and licenses',
        'GET /api/routes/nonstop': 'WhatFliesWhere snapshot (CC BY-NC 4.0), paginated by from and to',
        'GET /api/routes': 'Historical airline records; supports ?from, ?to, ?airline, ?codeshare, ?limit, ?offset',
        'GET /api/routes/stats': 'Route counts (total, distinct airlines, distinct pairs)',
        'GET /api/cities': 'All cities; supports ?q, ?country_code, ?time_zone, ?limit, ?offset',
        'GET /api/cities/:code': 'Single city by code (e.g. /api/cities/AAL)',
        'GET /api/cities/nearest?lat=&lng=': 'Nearest city to given coordinates',
        'GET /api/alliances': 'All airline alliances; supports ?q, ?limit, ?offset',
        'GET /api/alliances/:name': 'Single alliance by name (e.g. /api/alliances/Star%20Alliance)',
        'GET /api/alliances/airline/:code': 'Alliance an airline IATA code belongs to',
        'GET /api/stats': 'Record counts for every dataset',
        'GET /health': 'Health check',
      },
    });
  });

  app.get('/api/datasets', async (_req, res, next) => {
    try {
      res.json(await datasets());
    } catch (err) {
      next(err);
    }
  });

  app.use('/api/airports', airportRouter);
  app.use('/api/airlines', airlineRouter);
  app.use('/api/aircraft', aircraftRouter);
  app.use('/api/countries', countryRouter);
  app.use('/api/routes', routeRouter);
  app.use('/api/cities', cityRouter);
  app.use('/api/alliances', allianceRouter);
  app.use('/api/stats', statsRouter);

  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not found' });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

export default createApp;
