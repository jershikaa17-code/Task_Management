
const dotenv = require('dotenv');
dotenv.config();
const requiredVariables = [
    'JWT_SECRET',
    'DB_HOST',
    'DB_PORT',
    'DB_USER',
    'DB_PASSWORD',
    'DB_NAME'
];





const missingVariables = requiredVariables.filter(variable => !process.env[variable]);

if (missingVariables.length > 0) {
    throw new Error(
        `Configuration error: Missing environment variables: ${missingVariables.join(', ')}`
    );
}

const config = Object.freeze({

    nodeEnv: process.env.NODE_ENV || 'development',
    port: Number(process.env.PORT || 3000),

    db: Object.freeze({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        name: process.env.DB_NAME,
        poolMax: Number(process.env.DB_POOL_MAX || 10)
    }),


    jwt: Object.freeze({
        secret: process.env.JWT_SECRET,
        expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    }),

    cors: Object.freeze({
        origins: (process.env.CORS_ORIGINS || '')
            .split(',')
            .map(origin => origin.trim())
            .filter(Boolean)
    }),


    loginRateLimit: Object.freeze({
        max: Number(process.env.LOGIN_RATE_LIMIT_MAX || 5),
        windowMs: Number(process.env.LOGIN_RATE_LIMIT_WINDOW_MS || 900000)
    })

});

module.exports = config;
