const { z } = require("zod");

const registerSchema = z.object({
    name: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(255).toLowerCase(),
    password: z.string().min(8).max(72)
}).strict();

module.exports = { registerSchema };
