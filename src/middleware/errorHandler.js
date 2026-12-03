
const { AppError } = require("../utils/AppError");
const { sendError } = require("../utils/response");

function errorHandler(err, req, res, next) {
    console.error("Error:", {
        method: req.method,
        path: req.originalUrl,
        stack: err.stack
    });
    if (err.type === "entity.parse.failed") {
        return sendError(
            res,
            400,
            "INVALID_JSON",
            "Invalid JSON request body"
        );
    }

    if (err instanceof AppError) {
        return sendError(
            res,
            err.statusCode,
            err.code,
            err.message,
            err.details
        );
    }
    if (err.code === "23505") {
        return sendError(
            res,
            409,
            "DUPLICATE_VALUE",
            "This value already exists"
        );
    }

    if (err.code === "23503") {
        return sendError(
            res,
            409,
            "FOREIGN_KEY_ERROR",
            "Related record does not exist"
        );
    }

    if (err.code === "22P02") {
        return sendError(
            res,
            400,
            "INVALID_VALUE",
            "Invalid value provided"
        );
    }
    return sendError(
        res,
        500,
        "INTERNAL_SERVER_ERROR",
        "Something went wrong"
    );
}

module.exports = errorHandler;
