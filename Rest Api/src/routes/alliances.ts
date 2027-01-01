import { Router, Request, Response, NextFunction } from 'express';
import { listAlliances, getAlliance, getAllianceForAirline } from '../data/alliances';
import { parsePagination, hasQueryParams, paginate, strParam } from './pagination';

const router = Router();
const LIST_PARAMS = ['q', 'limit', 'offset'];

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!hasQueryParams(req, LIST_PARAMS)) {
      res.set('Cache-Control', 'public, max-age=3600');
      res.json(await listAlliances());
      return;
    }
    const pagination = parsePagination(req);
    if ('error' in pagination) {
      res.status(400).json({ error: pagination.error });
      return;
    }
    res.json(paginate(await listAlliances(strParam(req, 'q')), pagination));
  } catch (err) {
    next(err);
  }
});

/** ?airline=BA -> the alliance that airline belongs to. */
router.get('/airline/:code', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const alliance = await getAllianceForAirline(req.params.code);
    if (!alliance) {
      res.status(404).json({ error: `No alliance found for airline "${req.params.code.toUpperCase()}"` });
      return;
    }
    res.json(alliance);
  } catch (err) {
    next(err);
  }
});

router.get('/:name', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const alliance = await getAlliance(req.params.name);
    if (!alliance) {
      res.status(404).json({ error: `Alliance "${req.params.name}" not found` });
      return;
    }
    res.set('Cache-Control', 'public, max-age=3600');
    res.json(alliance);
  } catch (err) {
    next(err);
  }
});

export default router;
