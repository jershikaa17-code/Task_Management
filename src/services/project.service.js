const projectRepository = require("../repositories/project.repository");

async function updateProject(id, data) {
    return await projectRepository.update(id, {
        name: data.name,
        description: data.description
    });
}

module.exports = { updateProject };
