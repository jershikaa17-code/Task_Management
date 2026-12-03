const { pool } = require("../src/db/pool");

async function checkTable() {
    try {
        const constraints = await pool.query(`
            SELECT conname, pg_get_constraintdef(oid) AS definition
            FROM pg_constraint
            WHERE conrelid = 'task_comments'::regclass
        `);

        console.log("CONSTRAINTS:");
        console.table(constraints.rows);

        const comments = await pool.query(`
            SELECT COUNT(*) AS empty_comments
            FROM task_comments
            WHERE content IS NULL OR LENGTH(TRIM(content)) = 0
        `);

        console.log("EMPTY COMMENTS:");
        console.table(comments.rows);

    } catch (error) {
        console.error(error.message);
    } finally {
        await pool.end();
    }
}

checkTable();
