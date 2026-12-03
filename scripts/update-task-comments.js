const { pool } = require("../src/db/pool");

async function updateTable() {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        await client.query(`
            ALTER TABLE task_comments
            RENAME COLUMN author_id TO user_id
        `);

        await client.query(`
            ALTER TABLE task_comments
            RENAME COLUMN content TO comment
        `);

        await client.query(`
            ALTER TABLE task_comments
            DROP CONSTRAINT task_comments_author_id_fkey
        `);

        await client.query(`
            ALTER TABLE task_comments
            ADD CONSTRAINT task_comments_user_id_fkey
            FOREIGN KEY (user_id)
            REFERENCES users(id)
            ON DELETE RESTRICT
        `);

        await client.query(`
            ALTER TABLE task_comments
            ALTER COLUMN created_at SET DEFAULT NOW()
        `);

        await client.query(`
            ALTER TABLE task_comments
            ALTER COLUMN created_at TYPE TIMESTAMPTZ
            USING created_at AT TIME ZONE 'Asia/Kolkata'
        `);

        await client.query(`
            UPDATE task_comments
            SET created_at = NOW()
            WHERE created_at IS NULL
        `);

        await client.query(`
            ALTER TABLE task_comments
            ALTER COLUMN created_at SET NOT NULL
        `);

        await client.query("COMMIT");

        console.log("Task comments table updated successfully!");

    } catch (error) {
        await client.query("ROLLBACK");
        console.error("Update failed:", error.message);
        process.exitCode = 1;
    } finally {
        client.release();
        await pool.end();
    }
}

updateTable();
