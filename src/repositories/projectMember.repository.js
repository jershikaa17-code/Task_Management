const { query } = require("../db/pool");

// 1. Add a member to a project
async function addMember(projectId, userId, role = "MEMBER") {
    const result = await query(
        `INSERT INTO project_members (project_id, user_id, role)
         VALUES ($1, $2, $3)
         RETURNING project_id, user_id, role, joined_at`,
        [projectId, userId, role]
    );

    return result.rows[0];
}

// 2. Remove a member from a project
async function removeMember(projectId, userId) {
    const result = await query(
        `DELETE FROM project_members
         WHERE project_id = $1 AND user_id = $2
         RETURNING project_id, user_id`,
        [projectId, userId]
    );

    return result.rows[0] || null;
}

// 3. List project members (without password hashes)
async function listMembers(projectId) {
    const result = await query(
        `SELECT u.id, u.name, u.email, pm.role, pm.joined_at
         FROM project_members pm
         JOIN users u ON pm.user_id = u.id
         WHERE pm.project_id = $1
         ORDER BY pm.joined_at ASC`,
        [projectId]
    );

    return result.rows;
}

// 4. Get a user's role in a project
async function getRole(projectId, userId) {
    const result = await query(
        `SELECT role
         FROM project_members
         WHERE project_id = $1 AND user_id = $2`,
        [projectId, userId]
    );

    return result.rows[0]?.role || null;
}

module.exports = {
    addMember,
    removeMember,
    listMembers,
    getRole
};
