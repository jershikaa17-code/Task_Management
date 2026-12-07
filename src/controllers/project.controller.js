const projectService = require("../services/project.service");

async function updateProject(req, res, next) {
    try {
        const project = await projectService.updateProject(
            req.params.projectId,
            req.body
        );

        return res.status(200).json(project);
    } catch (error) {
        next(error);
    }
}

module.exports = { updateProject };
