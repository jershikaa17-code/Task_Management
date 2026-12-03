
class AppError extends Error {
    constructor(message, statusCode, code, details) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        if (details) {
            this.details = details;
        }
        this.isOperational = true;
    }
}
class ValidationError extends AppError {
    constructor(message = "Invalid input", details) {
        super(message, 400, "VALIDATION_ERROR", details);
    }
}

class UnauthorizedError extends AppError {
    constructor(message = "Unauthorized", details) {
        super(message, 401, "UNAUTHORIZED", details);
    }
}

class ForbiddenError extends AppError {
    constructor(message = "Access denied", details) {
        super(message, 403, "FORBIDDEN", details);
    }
}

class NotFoundError extends AppError {
    constructor(message = "Resource not found", details) {
        super(message, 404, "NOT_FOUND", details);
    }
}

class ConflictError extends AppError {
    constructor(message = "Conflict", details) {
        super(message, 409, "CONFLICT", details);
    }
}

module.exports = {
    AppError,
    ValidationError,
    UnauthorizedError,
    ForbiddenError,
    NotFoundError,
    ConflictError
};
