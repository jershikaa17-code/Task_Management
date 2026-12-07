const { query } = require("../db/pool");

// Create task
async function create(data) {
    const result = await query(
        `INSERT INTO tasks (project_id, title, description, status, priority, assigned_to)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [
            data.project_id,
            data.title,
            data.description || null,
            data.status || "TODO",
            data.priority || "MEDIUM",
            data.assigned_to || null
        ]
    );

    return result.rows[0];
}

// Find task by ID
async function findById(id) {
    const result = await query(
        "SELECT * FROM tasks WHERE id = $1",
        [id]
    );

    return result.rows[0] || null;
}

// Update task safely
async function update(id, fields) {
    const allowedFields = ["title", "description", "status", "priority", "assigned_to"];

    const updates = Object.keys(fields)
        .filter(key => allowedFields.includes(key));

    if (updates.length === 0) {
        return findById(id);
    }

    const values = updates.map(key => fields[key]);
    const setQuery = updates.map((key, index) => `${key} = $${index + 1}`).join(", ");

    values.push(id);

    const result = await query(
        `UPDATE tasks SET ${setQuery}, updated_at = NOW()
         WHERE id = $${values.length}
         RETURNING *`,
        values
    );

    return result.rows[0] || null;
}

// Delete task
async function deleteTask(id) {
    const result = await query(
        "DELETE FROM tasks WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0] || null;
}

module.exports = {
    create,
    findById,
    update,
    delete: deleteTask
};
async function findAssignedToUser(userId) {
    const result = await query(
        `SELECT t.id, t.title, t.status, t.priority, t.due_date,
                t.project_id, p.name AS project_name
         FROM tasks t
         JOIN projects p ON t.project_id = p.id
         WHERE t.assigned_to = $1`,
        [userId]
    );

    return result.rows;
}
