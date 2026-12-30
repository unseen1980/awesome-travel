"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const parsedPort = Number(process.env.PORT);
exports.default = {
    port: Number.isInteger(parsedPort) && parsedPort > 0 ? parsedPort : 3000,
};
//# sourceMappingURL=config.js.map