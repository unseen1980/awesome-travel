"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = void 0;
const express_1 = __importDefault(require("express"));
const morgan_1 = __importDefault(require("morgan"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const airports_1 = __importDefault(require("./routes/airports"));
function createApp() {
    const app = (0, express_1.default)();
    app.use((0, morgan_1.default)('dev'));
    app.use(express_1.default.json());
    app.use(express_1.default.urlencoded({ extended: false }));
    app.use((0, cookie_parser_1.default)());
    app.use((req, res, next) => {
        res.set('Access-Control-Allow-Origin', '*');
        res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
        res.set('Access-Control-Allow-Headers', 'Content-Type');
        if (req.method === 'OPTIONS') {
            res.sendStatus(204);
            return;
        }
        next();
    });
    app.get('/health', (_req, res) => {
        res.json({ status: 'ok' });
    });
    app.get('/', (_req, res) => {
        res.json({
            name: 'awesome-travel airports API',
            endpoints: {
                'GET /api/airports': 'All airports (IATA-keyed map); supports ?q, ?continent, ?type, ?limit, ?offset',
                'GET /api/airports/:code': 'Single airport by IATA code (e.g. /api/airports/LHR)',
                'GET /api/airports/nearest?lat=&lng=': 'Nearest airport to given coordinates',
                'GET /api/airports/stats': 'Counts by continent and type',
                'GET /health': 'Health check',
            },
        });
    });
    app.use('/api/airports', airports_1.default);
    app.use((_req, res) => {
        res.status(404).json({ error: 'Not found' });
    });
    app.use((err, _req, res, _next) => {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    });
    return app;
}
exports.createApp = createApp;
exports.default = createApp;
//# sourceMappingURL=app.js.map