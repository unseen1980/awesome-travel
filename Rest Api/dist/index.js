"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = require("http");
const config_1 = __importDefault(require("./config"));
const app_1 = __importDefault(require("./app"));
const app = (0, app_1.default)();
const server = (0, http_1.createServer)(app);
server.listen(config_1.default.port, () => {
    console.log(`Server started on port ${config_1.default.port}`);
});
server.on('error', (e) => {
    console.error('Error starting server', e);
});
const shutdown = () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 5000).unref();
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
//# sourceMappingURL=index.js.map