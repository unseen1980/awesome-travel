import { Router, Request, Response, NextFunction } from 'express';
import { listCountries, getCountry } from '../data/countries';
import { parsePagination, hasQueryParams, paginate, strParam } from './pagination';

const router = Router();
const LIST_PARAMS = ['q', 'lang', 'limit', 'offset'];

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!hasQueryParams(req, LIST_PARAMS)) {
      res.set('Cache-Control', 'public, max-age=3600');
      res.json(await listCountries({}));
      return;
    }
    const pagination = parsePagination(req);
    if ('error' in pagination) {
      res.status(400).json({ error: pagination.error });
      return;
    }
    const records = await listCountries({ q: strParam(req, 'q'), lang: strParam(req, 'lang') });
    res.json(paginate(records, pagination));
  } catch (err) {
    next(err);
  }
});

router.get('/:name', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const country = await getCountry(req.params.name, strParam(req, 'lang'));
    if (!country) {
      res.status(404).json({ error: `Country "${req.params.name}" not found` });
      return;
    }
    res.set('Cache-Control', 'public, max-age=3600');
    res.json(country);
  } catch (err) {
    next(err);
  }
});

export default router;
