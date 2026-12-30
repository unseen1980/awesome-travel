"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const airports_1 = require("../data/airports");
const router = (0, express_1.Router)();
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 200;
function parsePagination(req) {
    const limitRaw = req.query.limit;
    const offsetRaw = req.query.offset;
    let limit = DEFAULT_LIMIT;
    let offset = 0;
    if (limitRaw !== undefined) {
        const parsed = Number(limitRaw);
        if (!Number.isInteger(parsed) || parsed < 1 || parsed > MAX_LIMIT) {
            return { error: `limit must be an integer between 1 and ${MAX_LIMIT}` };
        }
        limit = parsed;
    }
    if (offsetRaw !== undefined) {
        const parsed = Number(offsetRaw);
        if (!Number.isInteger(parsed) || parsed < 0) {
            return { error: 'offset must be a non-negative integer' };
        }
        offset = parsed;
    }
    return { limit, offset };
}
router.get('/nearest', async (req, res, next) => {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
        res.status(400).json({ error: 'Provide valid lat (-90..90) and lng (-180..180) query parameters' });
        return;
    }
    try {
        const result = await (0, airports_1.nearestAirport)(lat, lng);
        if (!result) {
            res.status(404).json({ error: 'No airports available' });
            return;
        }
        res.json({ ...result, distanceKm: Math.round(result.distanceKm * 100) / 100 });
    }
    catch (err) {
        next(err);
    }
});
router.get('/stats', async (_req, res, next) => {
    try {
        res.json(await (0, airports_1.getStats)());
    }
    catch (err) {
        next(err);
    }
});
router.get('/', async (req, res, next) => {
    try {
        const hasParams = ['q', 'continent', 'type', 'limit', 'offset'].some((k) => req.query[k] !== undefined);
        if (!hasParams) {
            const airports = await (0, airports_1.listAirports)({});
            const map = {};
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
        const records = await (0, airports_1.listAirports)({
            q: typeof req.query.q === 'string' ? req.query.q : undefined,
            continent: typeof req.query.continent === 'string' ? req.query.continent : undefined,
            type: typeof req.query.type === 'string' ? req.query.type : undefined,
        });
        const page = records.slice(pagination.offset, pagination.offset + pagination.limit);
        res.json({
            data: page,
            total: records.length,
            limit: pagination.limit,
            offset: pagination.offset,
        });
    }
    catch (err) {
        next(err);
    }
});
router.get('/:code', async (req, res, next) => {
    try {
        const airport = await (0, airports_1.getAirport)(req.params.code);
        if (!airport) {
            res.status(404).json({ error: `Airport with IATA code "${req.params.code.toUpperCase()}" not found` });
            return;
        }
        res.set('Cache-Control', 'public, max-age=3600');
        res.json(airport);
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
//# sourceMappingURL=airports.js.map