import { Router, Request, Response, NextFunction } from 'express';
import { listAirlines, getAirline, getAirlineStats } from '../data/airlines';
import { parsePagination, hasQueryParams, paginate, strParam, boolParam } from './pagination';

const router = Router();
const LIST_PARAMS = ['q', 'iata', 'icao', 'country', 'active', 'limit', 'offset'];

router.get('/stats', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(await getAirlineStats());
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!hasQueryParams(req, LIST_PARAMS)) {
      res.set('Cache-Control', 'public, max-age=3600');
      res.json(await listAirlines({}));
      return;
    }
    const pagination = parsePagination(req);
    if ('error' in pagination) {
      res.status(400).json({ error: pagination.error });
      return;
    }
    const records = await listAirlines({
      q: strParam(req, 'q'),
      iata: strParam(req, 'iata'),
      icao: strParam(req, 'icao'),
      country: strParam(req, 'country'),
      active: boolParam(req, 'active'),
    });
    res.json(paginate(records, pagination));
  } catch (err) {
    next(err);
  }
});

router.get('/:code', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const airline = await getAirline(req.params.code);
    if (!airline) {
      res.status(404).json({ error: `Airline with IATA/ICAO code "${req.params.code.toUpperCase()}" not found` });
      return;
    }
    res.set('Cache-Control', 'public, max-age=3600');
    res.json(airline);
  } catch (err) {
    next(err);
  }
});

export default router;
