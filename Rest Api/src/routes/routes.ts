import { Router, Request, Response, NextFunction } from 'express';
import { listRoutes, getRouteStats } from '../data/routes';
import { parsePagination, hasQueryParams, paginate, strParam, boolParam } from './pagination';

const router = Router();
const LIST_PARAMS = ['from', 'to', 'airline', 'codeshare', 'limit', 'offset'];

router.get('/stats', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(await getRouteStats());
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!hasQueryParams(req, LIST_PARAMS)) {
      res.set('Cache-Control', 'public, max-age=3600');
      res.json(await listRoutes({}));
      return;
    }
    const pagination = parsePagination(req);
    if ('error' in pagination) {
      res.status(400).json({ error: pagination.error });
      return;
    }
    const records = await listRoutes({
      from: strParam(req, 'from'),
      to: strParam(req, 'to'),
      airline: strParam(req, 'airline'),
      codeshare: boolParam(req, 'codeshare'),
    });
    res.json(paginate(records, pagination));
  } catch (err) {
    next(err);
  }
});

export default router;
