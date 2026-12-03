const { verifyToken } = require("../utils/token");
const userRepository = require("../repositories/user.repository");

async function requireAuth(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const token = authHeader.split(" ")[1];
        const decoded = verifyToken(token);

        const user = await userRepository.findById(decoded.sub);

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = { id: user.id };
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

module.exports = requireAuth;
