
const app = require("./app");
const config = require("./config");
const { pool } = require("./db/pool");
const PORT = config.port;
const server = app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
var isShuttingDown = false;
function shutdown() {
    if (isShuttingDown) {
        return;
    }

    isShuttingDown = true;
    console.log("Shutting down server...");

    const timeout = setTimeout(() => {
        console.error("SHUTTING DOWN.");
        process.exit(1);
    }, 10000);

    server.close(async (error) => {
        if (error) {
            console.error("Server shutdown error:", error.message);
        }
        try {
            await pool.end();
            console.log("Database pool closed.");
        } catch (err) {
            console.error("Database shutdown:", err.message);
        }
        clearTimeout(timeout);
        console.log("Shutdown complete.");
        process.exit(error ? 1 : 0);
    });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
process.on("unhandledRejection", (error) => {
    console.error("Unhandled rejection:", error);
    shutdown();
});
process.on("uncaughtException", (error) => {
    console.error("Uncaught exception:", error);
    shutdown();
});
