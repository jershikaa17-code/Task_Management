async function recordActivity(client, { taskId, userId, action, oldValue, newValue }) {
    const result = await client.query(
        `INSERT INTO task_activity (task_id, user_id, action, old_value, new_value)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [taskId, userId, action, oldValue, newValue]
    );

    return result.rows[0];
}

async function listByTask(taskId) {
    const result = await query(
        `SELECT * FROM task_activity
         WHERE task_id = $1
         ORDER BY created_at ASC, id ASC`,
        [taskId]
    );

    return result.rows;
}

module.exports = { recordActivity, listByTask };
