const { z } = require("zod");

const createProjectSchema = z.object({
    name: z.string().trim().min(1).max(150),
    description: z.string().max(2000).nullable().optional()
}).strict();

const updateProjectSchema = z.object({
    name: z.string().trim().min(1).max(150),
    description: z.string().max(2000).nullable().optional()
}).strict();

module.exports = {
    createProjectSchema,
    updateProjectSchema
};
