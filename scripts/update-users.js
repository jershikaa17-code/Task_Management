const { pool } = require("../src/db/pool");

async function updateUsers() {
    try {
        await pool.query(`
            ALTER TABLE users
            ALTER COLUMN password_hash TYPE VARCHAR(255)
        `);

        await pool.query(`
            ALTER TABLE users
            ALTER COLUMN created_at SET DEFAULT NOW()
        `);

        await pool.query(`
            ALTER TABLE users
            ALTER COLUMN created_at TYPE TIMESTAMPTZ
            USING created_at AT TIME ZONE 'Asia/Kolkata'
        `);

        await pool.query(`
            UPDATE users
            SET created_at = NOW()
            WHERE created_at IS NULL
        `);

        await pool.query(`
            ALTER TABLE users
            ALTER COLUMN created_at SET NOT NULL
        `);

        console.log("Users table updated successfully!");
    } catch (error) {
        console.error("Migration update failed:", error.message);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
}

updateUsers();
