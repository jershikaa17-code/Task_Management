const userRepository = require("../repositories/user.repository");
const { hashPassword } = require("../utils/password");

async function registerUser(data) {
    const passwordHash = await hashPassword(data.password);

    try {
        return await userRepository.createUser({
            name: data.name,
            email: data.email,
            password_hash: passwordHash
        });
    } catch (error) {
        if (error.code === "23505") {
            const conflict = new Error("Email is already registered");
            conflict.statusCode = 409;
            throw conflict;
        }

        throw error;
    }
}

module.exports = { registerUser };
