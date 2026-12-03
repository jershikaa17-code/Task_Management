const { pool } = require("../src/db/pool");

async function checkConstraints() {
    try {
        const result = await pool.query(`
            SELECT conname, pg_get_constraintdef(oid) AS definition
            FROM pg_constraint
            WHERE conrelid = 'project_members'::regclass
        `);

        console.table(result.rows);
    } catch (error) {
        console.error(error.message);
    } finally {
        await pool.end();
    }
}

checkConstraints();
