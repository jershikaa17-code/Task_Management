
const { Pool } = require('pg');
const config = require('../config');

const pool = new Pool({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.name,
    max: config.db.poolMax
});

pool.on('error', (err) => {
    console.error('Database pool error:', err.message);
});

async function query(text, params = []) {
    if (typeof text !== 'string' || !/\$\d+/.test(text)) {
        throw new Error('Use parameterized SQL queries with $1, $2, etc.');
    }
    if (!Array.isArray(params)) {
        throw new Error('Query parameters must be an array.');
    }

    return pool.query(text, params);
}
async function healthCheck() {
    try {
        await pool.query('SELECT 1');
        return true;
    } catch (err) {
        console.error('Database health check failed:', err.message);
        return false;
    }
}
module.exports = {
    pool,
    query,
    healthCheck
};
