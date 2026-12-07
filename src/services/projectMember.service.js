const users = require("../repositories/user.repository");
const members = require("../repositories/projectMember.repository");

async function addMember(projectId, userId) {
    const user = await users.findById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    try {
        return await members.addMember(projectId, userId, "MEMBER");
    } catch (error) {
        if (error.code === "23505") {
            const conflict = new Error("User is already a member");
            conflict.statusCode = 409;
            throw conflict;
        }

        throw error;
    }
}

module.exports = { addMember };
