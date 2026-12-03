const { query } = require("../db/pool");

// 1. Create a project
async function create(data) {
    const result = await query(
        `INSERT INTO projects (name, description, owner_id)
         VALUES ($1, $2, $3)
         RETURNING id, name, description, owner_id, created_at, updated_at`,
        [data.name, data.description || null, data.owner_id]
    );

    return result.rows[0];
}

// 2. Find project by ID
async function findById(id) {
    const result = await query(
        `SELECT id, name, description, owner_id, created_at, updated_at
         FROM projects
         WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
}

// 3. Find projects accessible to a user
async function findAccessibleByUser(userId) {
    const result = await query(
        `SELECT DISTINCT p.id, p.name, p.description, p.owner_id,
                p.created_at, p.updated_at
         FROM projects p
         LEFT JOIN project_members pm ON p.id = pm.project_id
         WHERE p.owner_id = $1 OR pm.user_id = $1
         ORDER BY p.created_at DESC`,
        [userId]
    );

    return result.rows;
}

// 4. Update project name and description
async function update(id, data) {
    const result = await query(
        `UPDATE projects
         SET name = $1, description = $2
         WHERE id = $3
         RETURNING id, name, description, owner_id, created_at, updated_at`,
        [data.name, data.description || null, id]
    );

    return result.rows[0] || null;
}

// 5. Delete project
async function deleteProject(id) {
    const result = await query(
        `DELETE FROM projects
         WHERE id = $1
         RETURNING id, name, description, owner_id, created_at, updated_at`,
        [id]
    );

    return result.rows[0] || null;
}

module.exports = {
    create,
    findById,
    findAccessibleByUser,
    update,
    delete: deleteProject
};
