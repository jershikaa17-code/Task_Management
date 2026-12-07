const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");
const jwt = require("jsonwebtoken");
const config = require("./config");
const { pool, healthCheck } = require("./db/pool");
const app = express();
const validate = require("./middleware/validate");
const { projectIdParams, taskParams } = require("./validators/idValidator");
const allowedOrigins = config.cors.origins;
const projectRoutes = require("./routes/project.routes");
app.use("/api/projects", projectRoutes);
const projectMemberRoutes = require("./routes/projectMember.routes");
app.use("/api/projects", projectMemberRoutes);
if (config.nodeEnv === "production" && allowedOrigins.includes("*")) {
    throw new Error("not allowed to use '*' in production for CORS origins");
}
const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"]
};

app.use(helmet());
app.use(cors(corsOptions));
app.use(requestLogger);
app.use(express.json({ limit: "100kb" }));
const JWT_SECRET = config.jwt.secret;
const users = [
    {
        id: 1,
        username: "Ananya",
        password: "Hello",
        role: "user"
    }
];
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(
        u => u.username === username && u.password === password
    );
    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: "1h" }
    );
    res.json({ message: "Login successful", token });
});
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "Authorization header missing" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Token missing" });
    }

    try {
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch (error) {
        res.status(403).json({ message: "Invalid or expired token" });
    }
};

app.get("/profile", authenticateJWT, (req, res) => {
    res.json({ message: "Profile accessed", user: req.user });
});

app.get("/admin", authenticateJWT, (req, res) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Access denied: admin role required" });
    }

    res.json({ message: "Admin panel accessed" });
});

app.get("/api/health", async (req, res) => {
    const isHealthy = await healthCheck();

    if (!isHealthy) {
        return res.status(503).json({ status: "error" });
    }

    res.status(200).json({ status: "ok" });
});

app.get("/api/projects/:projectId/tasks", async (req, res) => {
    const projectId = req.params.projectId;

    const result = await pool.query(
        "SELECT * FROM tasks WHERE project_id = $1",
        [projectId]
    );

    res.json(result.rows);
});
app.post("/api/projects/:projectId/tasks", async (req, res) => {
    const projectId = req.params.projectId;
    const { title, description } = req.body;

    const result = await pool.query(
        "INSERT INTO tasks (project_id, title, description) VALUES ($1, $2, $3) RETURNING *",
        [projectId, title, description]
    );

    res.status(201).json({
        message: "Task created successfully",
        task: result.rows[0]
    });
});

app.put("/api/projects/:projectId/tasks/:id", async (req, res) => {
    const projectId = req.params.projectId;
    const id = Number(req.params.id);
    const { title, description, status } = req.body;

    const result = await pool.query(
        "UPDATE tasks SET title = $1, description = $2, status = $3 WHERE id = $4 AND project_id = $5 RETURNING *",
        [title, description, status, id, projectId]
    );

    if (!result.rows[0]) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json({
        message: "Task updated successfully",
        task: result.rows[0]
    });
});

app.delete("/api/projects/:projectId/tasks/:id", async (req, res) => {
    const projectId = req.params.projectId;
    const id = req.params.id;

    const result = await pool.query(
        "DELETE FROM tasks WHERE id = $1 AND project_id = $2 RETURNING *",
        [id, projectId]
    );

    if (!result.rows[0]) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: {
            code: "NOT_FOUND",
            message: "Route not found"
        }
    });
});
app.use(errorHandler);

module.exports = app;
