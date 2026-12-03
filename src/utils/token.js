const jwt = require("jsonwebtoken");
const config = require("../config");

function signToken(user) {
    return jwt.sign(
        { sub: String(user.id) },
        config.jwt.secret,
        {
            algorithm: "HS256",
            expiresIn: process.env.JWT_EXPIRES_IN || "1h"
        }
    );
}

function verifyToken(token) {
    return jwt.verify(
        token,
        config.jwt.secret,
        {
            algorithms: ["HS256"]
        }
    );
}

module.exports = { signToken, verifyToken };
