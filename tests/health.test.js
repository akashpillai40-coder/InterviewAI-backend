const request = require("supertest");
const app = require("../app");

describe("Health API", () => {
  test("GET /health should return status ok", async () => {   
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("ok");
  });
});

//test(title, functionToRun);