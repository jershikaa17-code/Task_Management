const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth");
const {
    loadProjectAccess,
    requireProjectOwner
} = require("../middleware/projectAccess");

const validate = require("../middleware/validate");
const { updateProjectSchema } = require("../validators/project.validator");
const projectController = require("../controllers/project.controller");

router.put(
    "/:projectId",
    requireAuth,
    loadProjectAccess,
    requireProjectOwner,
    validate({ body: updateProjectSchema }),
    projectController.updateProject
);

module.exports = router;
