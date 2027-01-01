import { Router, Request, Response, NextFunction } from 'express';
import { listAirports } from '../data/airports';
import { listAirlines } from '../data/airlines';
import { listAircraft } from '../data/aircraft';
import { listCountries } from '../data/countries';
import { listRoutes } from '../data/routes';
import { listCities } from '../data/cities';
import { listAlliances } from '../data/alliances';

const router = Router();

router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const [airports, airlines, aircraft, countries, routes, cities, alliances] = await Promise.all([
      listAirports({}),
      listAirlines({}),
      listAircraft(),
      listCountries({}),
      listRoutes({}),
      listCities({}),
      listAlliances(),
    ]);
    res.json({
      airports: airports.length,
      airlines: airlines.length,
      aircraft: aircraft.length,
      countries: countries.length,
      routes: routes.length,
      cities: cities.length,
      alliances: alliances.length,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
