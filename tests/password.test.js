const { hashPassword, verifyPassword } = require("../src/utils/password");

describe("Password utility", () => {
    test("should hash and verify password", async () => {
        const password = "Hello123";
        const hash = await hashPassword(password);

        expect(hash).not.toBe(password);
        expect(await verifyPassword(password, hash)).toBe(true);
    });

    test("should reject wrong password", async () => {
        const hash = await hashPassword("Hello123");

        expect(await verifyPassword("Wrong123", hash)).toBe(false);
    });
});
