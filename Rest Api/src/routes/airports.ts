import { Router, Request, Response, NextFunction } from 'express';
import { getAirport, listAirports, nearestAirport, getStats } from '../data/airports';
import { parsePagination, hasQueryParams, paginate, strParam } from './pagination';

const router = Router();
const LIST_PARAMS = ['q', 'continent', 'type', 'limit', 'offset'];

router.get('/nearest', async (req: Request, res: Response, next: NextFunction) => {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    res.status(400).json({ error: 'Provide valid lat (-90..90) and lng (-180..180) query parameters' });
    return;
  }
  try {
    const result = await nearestAirport(lat, lng);
    if (!result) {
      res.status(404).json({ error: 'No airports available' });
      return;
    }
    res.json({ ...result, distanceKm: Math.round(result.distanceKm * 100) / 100 });
  } catch (err) {
    next(err);
  }
});

router.get('/stats', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(await getStats());
  } catch (err) {
    next(err);
  }
});

// Backwards compatible: no query params -> the full IATA-keyed map, as before.
// With any filter/pagination param -> { data, total, limit, offset }.
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Backwards compatible: no query params -> the full IATA-keyed map, as before.
    // With any filter/pagination param -> { data, total, limit, offset }.
    if (!hasQueryParams(req, LIST_PARAMS)) {
      const airports = await listAirports({});
      const map: Record<string, unknown> = {};
      for (const record of airports) {
        const { iata, ...airport } = record;
        map[iata] = airport;
      }
      res.set('Cache-Control', 'public, max-age=3600');
      res.json(map);
      return;
    }
    const pagination = parsePagination(req);
    if ('error' in pagination) {
      res.status(400).json({ error: pagination.error });
      return;
    }
    const records = await listAirports({
      q: strParam(req, 'q'),
      continent: strParam(req, 'continent'),
      type: strParam(req, 'type'),
    });
    res.json(paginate(records, pagination));
  } catch (err) {
    next(err);
  }
});

router.get('/:code', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const airport = await getAirport(req.params.code);
    if (!airport) {
      res.status(404).json({ error: `Airport with IATA code "${req.params.code.toUpperCase()}" not found` });
      return;
    }
    res.set('Cache-Control', 'public, max-age=3600');
    res.json(airport);
  } catch (err) {
    next(err);
  }
});

export default router;
