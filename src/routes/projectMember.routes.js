const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth");
const {
    loadProjectAccess,
    requireProjectOwner
} = require("../middleware/projectAccess");

const validate = require("../middleware/validate");
const { addMemberSchema } = require("../validators/projectMember.validator");
const controller = require("../controllers/projectMember.controller");

router.post(
    "/:projectId/members",
    requireAuth,
    loadProjectAccess,
    requireProjectOwner,
    validate({ body: addMemberSchema }),
    controller.addMember
);

module.exports = router;
