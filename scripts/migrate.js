
const fs = require("fs");
const path = require("path");
const { pool } = require("../src/db/pool");
async function runMigrations() {
  const folder = path.join(__dirname, "..", "migrations");
  const files = fs.readdirSync(folder)
  .filter(file => file.endsWith(".sql"))
        .sort();
    await pool.query(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
            filename VARCHAR(255) PRIMARY KEY,
            applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
    `);
    for (const file of files) {
        const client = await pool.connect();

        try {
            await client.query("BEGIN");
            const check = await client.query(
                "SELECT filename FROM schema_migrations WHERE filename = $1",
                [file]
            );

            if (check.rows.length > 0) {
                console.log("Already applied:", file);
                await client.query("COMMIT");
                continue;
            }
            const filePath = path.join(folder, file);
            const sql = fs.readFileSync(filePath, "utf8");
            await client.query(sql);
            await client.query(
                "INSERT INTO schema_migrations (filename) VALUES ($1)",
                [file]
            );

            await client.query("COMMIT");

            console.log("Applied:", file);

        } catch (error) {
            await client.query("ROLLBACK");
            console.log("Migration failed:", file);
            throw error;

        } finally {
            client.release();
        }
    }

    console.log("Migrations completed...");
}
runMigrations()
    .catch(error => {
        console.error(error.message);
        process.exitCode = 1;
    })
    .finally(() => {
        pool.end();
    });
