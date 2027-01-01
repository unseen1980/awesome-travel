import { Router, Request, Response, NextFunction } from 'express';
import { listAircraft, getAircraft } from '../data/aircraft';
import { parsePagination, hasQueryParams, paginate, strParam } from './pagination';

const router = Router();
const LIST_PARAMS = ['q', 'limit', 'offset'];

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!hasQueryParams(req, LIST_PARAMS)) {
      res.set('Cache-Control', 'public, max-age=3600');
      res.json(await listAircraft());
      return;
    }
    const pagination = parsePagination(req);
    if ('error' in pagination) {
      res.status(400).json({ error: pagination.error });
      return;
    }
    res.json(paginate(await listAircraft(strParam(req, 'q')), pagination));
  } catch (err) {
    next(err);
  }
});

router.get('/:code', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const aircraft = await getAircraft(req.params.code);
    if (!aircraft) {
      res.status(404).json({ error: `Aircraft with code "${req.params.code.toUpperCase()}" not found` });
      return;
    }
    res.set('Cache-Control', 'public, max-age=3600');
    res.json(aircraft);
  } catch (err) {
    next(err);
  }
});

export default router;
