const { query } = require("../db/pool");


async function create(taskId, userId, comment) {
    const result = await query(
        `INSERT INTO task_comments (task_id, author_id, content)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [taskId, userId, comment]
    );

    return result.rows[0];
}

async function listByTask(taskId) {
    const result = await query(
        `SELECT c.id, c.task_id, c.content, c.created_at,
                u.id AS author_id, u.name AS author_name
         FROM task_comments c
         JOIN users u ON c.author_id = u.id
         WHERE c.task_id = $1
         ORDER BY c.created_at ASC, c.id ASC`,
        [taskId]
    );

    return result.rows;
}

module.exports = { create, listByTask };
