const projects = require("../repositories/project.repository");
const members = require("../repositories/projectMember.repository");

async function loadProjectAccess(req, res, next) {
    try {
        const project = await projects.findById(req.params.projectId);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const role = await members.getRole(project.id, req.user.id);

        req.project = project;
        req.projectRole =
            Number(project.owner_id) === Number(req.user.id)
                ? "OWNER"
                : role;

        if (!req.projectRole) {
            return res.status(403).json({ message: "Access denied" });
        }

        next();
    } catch (error) {
        next(error);
    }
}

function requireProjectMember(req, res, next) {
    if (!req.projectRole) {
        return res.status(403).json({ message: "Access denied" });
    }
    next();
}

function requireProjectOwner(req, res, next) {
    if (req.projectRole !== "OWNER") {
        return res.status(403).json({ message: "Owner access required" });
    }
    next();
}

module.exports = {
    loadProjectAccess,
    requireProjectMember,
    requireProjectOwner
};
