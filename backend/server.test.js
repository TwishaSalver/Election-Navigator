import request from "supertest";
import app from "./server.js";

describe("Election Assistant API", () => {
  it("should return status 200 for health check", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("status");
  });

  it("should return 400 if question is missing", async () => {
    const res = await request(app)
      .post("/api/ask")
      .send({});
    
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should return 400 if question is empty", async () => {
    const res = await request(app)
      .post("/api/ask")
      .send({ question: "   " });
    
    expect(res.statusCode).toEqual(400);
  });

  it("should return 400 if question is too long", async () => {
    const res = await request(app)
      .post("/api/ask")
      .send({ question: "a".repeat(501) });
    
    expect(res.statusCode).toEqual(400);
  });
});
