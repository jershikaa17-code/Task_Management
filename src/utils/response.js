
function sendSuccess(res, status, data, meta) {
    if (status === 204) {
        return res.status(204).end();
    }
    const response = {
        success: true,
        data
    };
    if (meta) {
        response.meta = meta;
    }
    return res.status(status).json(response);
}
function sendError(res, status, code, message, details) {
    const response = {
        success: false,
        error: {
            code,
            message
        }
    };
    if (details) {
        response.error.details = details;
    }

    return res.status(status).json(response);
}
module.exports = {
    sendSuccess,
    sendError
};
