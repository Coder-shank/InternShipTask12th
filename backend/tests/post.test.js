import request from "supertest";
import app from "../app.js";
import mongoose from "mongoose";
import User from "../models/User.js";
import Post from "../models/Post.js";

let token;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST);
  const userRes = await request(app)
    .post("/api/auth/register")
    .send({ name: "Test", email: "test2@example.com", password: "123456" });
  token = userRes.body.token;
});

afterAll(async () => {
  await User.deleteMany({});
  await Post.deleteMany({});
  await mongoose.connection.close();
});

describe("Post Endpoints", () => {
  it("should create a new post", async () => {
    const res = await request(app)
      .post("/api/posts")
      .set("Authorization", `Bearer ${token}`)
      .send({ content: "Hello world" });
    expect(res.statusCode).toEqual(201);
    expect(res.body.post).toHaveProperty("content", "Hello world");
  });

  it("should get all posts", async () => {
    const res = await request(app)
      .get("/api/posts")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.posts.length).toBeGreaterThan(0);
  });
});
