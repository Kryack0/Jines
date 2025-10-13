"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dataSourceOptions = void 0;
const dotenv_1 = require("dotenv");
const typeorm_1 = require("typeorm");
const user_1 = require("../../../apps/users/src/users/entity/user");
const token_1 = require("../../../apps/users/src/users/entity/token");
(0, dotenv_1.config)({ path: '.env' });
exports.dataSourceOptions = {
    type: 'postgres',
    host: '127.0.0.1',
    port: 5437,
    username: 'social-network',
    password: 'network',
    database: 'social-network',
    entities: [user_1.User, token_1.Token],
    migrations: [
        './migrations/migration/*.js',
        `${__dirname}/migrations/migration/*.js`,
    ],
    synchronize: false,
    logging: true,
};
const dataSource = new typeorm_1.DataSource(exports.dataSourceOptions);
exports.default = dataSource;
//# sourceMappingURL=data.js.map