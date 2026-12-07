const { registerSchema } = require("../src/validators/auth.validator");

test("Invalid registration should fail", () => {
    const result = registerSchema.safeParse({
        name: "",
        email: "wrong-email",
        password: "123"
    });

    expect(result.success).toBe(false);
});
