const service = require("../services/projectMember.service");

async function addMember(req, res, next) {
    try {
        const membership = await service.addMember(
            req.params.projectId,
            req.body.user_id
        );

        res.status(201).json(membership);
    } catch (error) {
        next(error);
    }
}

module.exports = { addMember };
