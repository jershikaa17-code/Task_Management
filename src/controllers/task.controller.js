const taskRepository = require("../repositories/task.repository");

async function getTask(req, res, next) {
    try {
        const task = await taskRepository.findById(req.params.id);
        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}

module.exports = { getTask };
async function updateTask(req, res, next) {
    try {
        const task = await taskService.updateTask(req.params.id, req.body);
        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}
async function getMyTasks(req, res, next) {
    try {
        const tasks = await taskRepository.findAssignedToUser(req.user.id);
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
}
