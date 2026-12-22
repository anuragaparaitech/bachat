import request from "supertest";
import app from "../../src/app"; // adjust to where your Express app is exported

const EMAIL = process.env.TEST_ADMIN_EMAIL ?? "admin@bachat.in";
const PASSWORD = process.env.TEST_ADMIN_PASSWORD ?? "Admin@123";

describe("Auth smoke tests", () => {
  let accessToken = "";
  let refreshToken = "";

  it("logs in with valid credentials", async () => {
    const res = await request(app).post("/api/v1/auth/login")
      .send({ email: EMAIL, password: PASSWORD });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeDefined();
    accessToken = res.body.data.accessToken;
    refreshToken = res.body.data.refreshToken;
  });

  it("rejects a wrong password", async () => {
    const res = await request(app).post("/api/v1/auth/login")
      .send({ email: EMAIL, password: "wrong-password" });
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it("blocks a protected route without a token", async () => {
    const res = await request(app).get("/api/v1/staff");
    expect(res.status).toBe(401);
  });

  it("allows a protected route with a token", async () => {
    const res = await request(app).get("/api/v1/staff")
      .set("Authorization", `Bearer ${accessToken}`);
    expect(res.status).toBe(200);
  });

  it("refreshes the access token", async () => {
    const res = await request(app).post("/api/v1/auth/refresh")
      .send({ refreshToken });
    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toBeDefined();
  });
});