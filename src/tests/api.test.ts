import { createServer } from "http";
import { requestHandler } from "../app";
import { User } from "../types/user";

type ErrorResponse = {
  message: string;
  errors?: string[];
};

const PORT = 4001;
const BASE_URL = `http://localhost:${PORT}`;

describe("CRUD API Tests", () => {
  let server: any;
  let createdUserId: string;

  beforeAll((done) => {
    server = createServer(requestHandler);
    server.listen(PORT, done);
  });

  afterAll((done) => {
    server.close(done);
  });

  test("Should get all users (empty array)", async () => {
    const response = await fetch(`${BASE_URL}/api/users`);
    const users = (await response.json()) as User[];

    expect(response.status).toBe(200);
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBe(0);
  });

  test("Should create a new user", async () => {
    const userData = {
      username: "John Doe",
      age: 30,
      hobbies: ["reading", "swimming"],
    };

    const response = await fetch(`${BASE_URL}/api/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const newUser = (await response.json()) as User;

    expect(response.status).toBe(201);
    expect(newUser.id).toBeDefined();
    expect(newUser.username).toBe(userData.username);
    expect(newUser.age).toBe(userData.age);
    expect(newUser.hobbies).toEqual(userData.hobbies);

    createdUserId = newUser.id;
  });

  test("Should get created user by ID", async () => {
    const response = await fetch(`${BASE_URL}/api/users/${createdUserId}`);
    const user = (await response.json()) as User;

    expect(response.status).toBe(200);
    expect(user.id).toBe(createdUserId);
    expect(user.username).toBe("John Doe");
  });

  test("Should update the created user", async () => {
    const updatedData = {
      username: "John Smith",
      age: 31,
      hobbies: ["reading", "swimming", "coding"],
    };

    const response = await fetch(`${BASE_URL}/api/users/${createdUserId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    const updatedUser = (await response.json()) as User;

    expect(response.status).toBe(200);
    expect(updatedUser.id).toBe(createdUserId);
    expect(updatedUser.username).toBe(updatedData.username);
    expect(updatedUser.age).toBe(updatedData.age);
    expect(updatedUser.hobbies).toEqual(updatedData.hobbies);
  });

  test("Should delete the user", async () => {
    const response = await fetch(`${BASE_URL}/api/users/${createdUserId}`, {
      method: "DELETE",
    });

    expect(response.status).toBe(204);
  });

  test("Should return 404 when trying to get deleted user", async () => {
    const response = await fetch(`${BASE_URL}/api/users/${createdUserId}`);
    const data = (await response.json()) as ErrorResponse;

    expect(response.status).toBe(404);
    expect(data.message).toBe("User not found");
  });

  test("Invalid user ID should return 400", async () => {
    const response = await fetch(`${BASE_URL}/api/users/invalid-id`);
    const data = (await response.json()) as ErrorResponse;

    expect(response.status).toBe(400);
    expect(data.message).toBe("Invalid user ID");
  });

  test("Non-existing endpoint should return 404", async () => {
    const response = await fetch(`${BASE_URL}/api/non-existing`);
    const data = (await response.json()) as ErrorResponse;

    expect(response.status).toBe(404);
    expect(data.message).toBe("Endpoint not found");
  });
});
