const users = require("../repositories/user.repository");
const members = require("../repositories/projectMember.repository");
async function assertAssignable(projectId, userId) {
    if (userId === null) return;
    const user = await users.findById(userId);

    if (!user) {
        const error = new Error("User does not exist");
        error.statusCode = 400;
        throw error;
    }

    const role = await members.getRole(projectId, userId);

    if (!role) {
        const error = new Error("User is not a project member");
        error.statusCode = 400;
        throw error;
    }
}

module.exports = { assertAssignable };
async function updateTask(id, data) {
    await assertAssignable(data.project_id, data.assigned_to ?? null);
    return tasks.update(id, data);
}
