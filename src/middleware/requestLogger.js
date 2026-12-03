
const config = require("../config");
function requestLogger(req, res, next) {
    if (config.nodeEnv === "test") {
        return next();
    }
    const start = Date.now();
    res.on("finish", () => {
        const time = Date.now() - start;
        console.log(
            req.method,
            req.originalUrl,
            res.statusCode,
            time + "ms"
        );
    });

    next();
}

module.exports = requestLogger;
