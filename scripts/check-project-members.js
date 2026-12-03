const { pool } = require("../src/db/pool");

async function checkTable() {
    try {
        const result = await pool.query(`
            SELECT column_name, data_type, character_maximum_length,
                   is_nullable, column_default
            FROM information_schema.columns
            WHERE table_name = 'project_members'
            ORDER BY ordinal_position
        `);

        console.table(result.rows);
    } catch (error) {
        console.error(error.message);
    } finally {
        await pool.end();
    }
}

checkTable();
