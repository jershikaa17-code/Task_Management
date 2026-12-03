const authService = require("../services/auth.service");

async function register(req, res, next) {
    try {
        const user = await authService.registerUser(req.body);

        return res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
            created_at: user.created_at
        });
    } catch (error) {
        next(error);
    }
}

module.exports = { register };
