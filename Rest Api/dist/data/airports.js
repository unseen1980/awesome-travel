"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStats = exports.nearestAirport = exports.listAirports = exports.getAirport = void 0;
const fs_1 = require("fs");
const path_1 = __importDefault(require("path"));
const dataPath = path_1.default.join(__dirname, 'airports_by_IATA.json');
let cache = null;
async function load() {
    if (cache)
        return cache;
    const raw = await fs_1.promises.readFile(dataPath, 'utf8');
    const parsed = JSON.parse(raw);
    cache = new Map(Object.entries(parsed).map(([iata, airport]) => [
        iata.toUpperCase(),
        { ...airport, iata: iata.toUpperCase() },
    ]));
    return cache;
}
async function getAirport(code) {
    const airports = await load();
    return airports.get(code.trim().toUpperCase());
}
exports.getAirport = getAirport;
async function listAirports(filters) {
    const airports = await load();
    let records = [...airports.values()];
    if (filters.q) {
        const needle = filters.q.toLowerCase();
        records = records.filter((a) => a.name.toLowerCase().includes(needle) || a.iata.toLowerCase().includes(needle));
    }
    if (filters.continent) {
        const continent = filters.continent.toUpperCase();
        records = records.filter((a) => a.continent.toUpperCase() === continent);
    }
    if (filters.type) {
        const type = filters.type.toLowerCase();
        records = records.filter((a) => a.type.toLowerCase() === type);
    }
    return records.sort((a, b) => a.iata.localeCompare(b.iata));
}
exports.listAirports = listAirports;
async function nearestAirport(lat, lng) {
    const airports = await load();
    let best = null;
    for (const airport of airports.values()) {
        const distanceKm = haversineKm(lat, lng, airport.latitude_deg, airport.longitude_deg);
        if (!best || distanceKm < best.distanceKm) {
            best = { airport, distanceKm };
        }
    }
    return best;
}
exports.nearestAirport = nearestAirport;
async function getStats() {
    const airports = await load();
    const byContinent = {};
    const byType = {};
    for (const airport of airports.values()) {
        byContinent[airport.continent] = (byContinent[airport.continent] || 0) + 1;
        byType[airport.type] = (byType[airport.type] || 0) + 1;
    }
    return { total: airports.size, byContinent, byType };
}
exports.getStats = getStats;
function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(a));
}
//# sourceMappingURL=airports.js.map