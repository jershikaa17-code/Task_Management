const request = require("supertest");
const app = require("../src/app");
test("Login with valid credentials", async () => {
    const response = await request(app)
        .post("/api/auth/login")
        .send({
            email: "abcd@gmail.com",
            password: "Hello"
        });

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();

    const me = await request(app)
        .get("/api/auth/me")
        .set("Authorization", `Bearer ${response.body.token}`);

    expect(me.status).toBe(200);
});
