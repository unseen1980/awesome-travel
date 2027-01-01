import { Router, Request, Response, NextFunction } from 'express';
import { listCities, getCity, nearestCity } from '../data/cities';
import { parsePagination, hasQueryParams, paginate, strParam } from './pagination';

const router = Router();
const LIST_PARAMS = ['q', 'country_code', 'time_zone', 'limit', 'offset'];

router.get('/nearest', async (req: Request, res: Response, next: NextFunction) => {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    res.status(400).json({ error: 'Provide valid lat (-90..90) and lng (-180..180) query parameters' });
    return;
  }
  try {
    const result = await nearestCity(lat, lng);
    if (!result) {
      res.status(404).json({ error: 'No cities available' });
      return;
    }
    res.json({ ...result, distanceKm: Math.round(result.distanceKm * 100) / 100 });
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!hasQueryParams(req, LIST_PARAMS)) {
      res.set('Cache-Control', 'public, max-age=3600');
      res.json(await listCities({}));
      return;
    }
    const pagination = parsePagination(req);
    if ('error' in pagination) {
      res.status(400).json({ error: pagination.error });
      return;
    }
    const records = await listCities({
      q: strParam(req, 'q'),
      countryCode: strParam(req, 'country_code'),
      timeZone: strParam(req, 'time_zone'),
    });
    res.json(paginate(records, pagination));
  } catch (err) {
    next(err);
  }
});

router.get('/:code', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const city = await getCity(req.params.code);
    if (!city) {
      res.status(404).json({ error: `City with code "${req.params.code.toUpperCase()}" not found` });
      return;
    }
    res.set('Cache-Control', 'public, max-age=3600');
    res.json(city);
  } catch (err) {
    next(err);
  }
});

export default router;
