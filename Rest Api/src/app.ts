import express, { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import airportRouter from './routes/airports';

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
      name: 'awesome-travel airports API',
      endpoints: {
        'GET /api/airports': 'All airports (IATA-keyed map); supports ?q, ?continent, ?type, ?limit, ?offset',
        'GET /api/airports/:code': 'Single airport by IATA code (e.g. /api/airports/LHR)',
        'GET /api/airports/nearest?lat=&lng=': 'Nearest airport to given coordinates',
        'GET /api/airports/stats': 'Counts by continent and type',
        'GET /health': 'Health check',
      },
    });
  });

  app.use('/api/airports', airportRouter);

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
