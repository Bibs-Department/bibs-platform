process.env.AUTH_RATE_LIMIT_MAX = "2";
process.env.AUTH_RATE_LIMIT_WINDOW_MS = "60000";
process.env.API_RATE_LIMIT_MAX = "100";
process.env.API_RATE_LIMIT_WINDOW_MS = "60000";

const request = require("supertest");

const app = require("../src/app");

describe("backend app safety middleware", () => {
  test("returns health status without database startup", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      ok: true,
      service: "backend-api"
    });
  });

  test("sets security and request id headers", async () => {
    const response = await request(app).get("/api/health").set("X-Request-Id", "test-request-id");

    expect(response.headers["x-content-type-options"]).toBe("nosniff");
    expect(response.headers["x-request-id"]).toBe("test-request-id");
  });

  test("returns consistent not found payloads", async () => {
    const response = await request(app).get("/api/does-not-exist");

    expect(response.status).toBe(404);
    expect(response.body.ok).toBe(false);
    expect(response.body.message).toBe("Route not found: GET /api/does-not-exist");
  });

  test("rate limits repeated auth requests", async () => {
    await request(app).get("/api/auth/me").expect(200);
    await request(app).get("/api/auth/me").expect(200);

    const response = await request(app).get("/api/auth/me");

    expect(response.status).toBe(429);
    expect(response.body).toEqual({
      ok: false,
      message: "Too many requests. Please try again later."
    });
  });
});
