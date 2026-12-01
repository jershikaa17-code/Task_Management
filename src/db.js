
const { Pool } = require("pg");
const config = require("./config");

const pool = new Pool({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.name,
    max: config.db.poolMax
});

module.exports = pool;
