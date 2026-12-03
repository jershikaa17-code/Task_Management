const { pool } = require("../src/db/pool");

async function updateTable() {
    try {
        await pool.query(`
            ALTER TABLE project_members
            ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'MEMBER',
            ADD COLUMN joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            ADD CONSTRAINT project_members_role_check
            CHECK (role IN ('OWNER', 'MEMBER'))
        `);

        console.log("Project members table updated successfully!");
    } catch (error) {
        console.error("Update failed:", error.message);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
}

updateTable();
