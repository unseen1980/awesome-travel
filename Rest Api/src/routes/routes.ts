import { Router, Request, Response, NextFunction } from 'express';
import { datasets, nonstop } from '../data/datasets';
import { listRoutes, getRouteStats } from '../data/routes';
import { parsePagination, hasQueryParams, paginate, strParam, boolParam } from './pagination';

const router = Router();
const LIST_PARAMS = ['from', 'to', 'airline', 'codeshare', 'limit', 'offset'];

router.get('/nonstop', async (req: Request, res: Response, next: NextFunction) => {
  const pagination = parsePagination(req);
  if ('error' in pagination) {
    res.status(400).json({ error: pagination.error });
    return;
  }
  if (Object.keys(req.query).some((k) => !['from', 'to', 'limit', 'offset'].includes(k))) {
    res.status(400).json({ error: 'Supported parameters are from, to, limit and offset' });
    return;
  }
  const from = strParam(req, 'from')?.toUpperCase();
  const to = strParam(req, 'to')?.toUpperCase();
  if ((req.query.from !== undefined && !/^[A-Z]{3}$/.test(from ?? '')) ||
      (req.query.to !== undefined && !/^[A-Z]{3}$/.test(to ?? ''))) {
    res.status(400).json({ error: 'Use three-letter IATA airport codes' });
    return;
  }
  try {
    const [snapshot, meta] = await Promise.all([nonstop(), datasets()]);
    if (snapshot.asOf !== meta.nonstop.asOf || snapshot.data.length !== meta.nonstop.count) {
      throw new Error('Nonstop data and metadata do not match');
    }
    const pairs = snapshot.data.filter((r) => (!from || r.from === from) && (!to || r.to === to));
    res.json({ dataset: meta.nonstop, ...paginate(pairs, pagination) });
  } catch (err) {
    next(err);
  }
});

router.use((_req, res, next) => {
  res.set('X-Route-Data', 'Historical archive, July 2016');
  next();
});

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
