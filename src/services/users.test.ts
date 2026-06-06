import { describe, it, expect, beforeEach } from "vitest";
import * as userService from "./users";
import { reset as resetDb } from "../db/user.db";

beforeEach(() => {
  resetDb();
});

const validUser = {
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  password: "secret123",
  isAdmin: false,
};

describe("createUser", () => {
  it("creates a user with valid data", () => {
    const user = userService.createUser(validUser);

    expect(user).toMatchObject({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: "secret123",
      isAdmin: false,
    });
    expect(user.id).toBeGreaterThan(0);
    expect(user.dateCreated).toBeGreaterThan(0);
  });

  it("defaults isAdmin to false when not provided", () => {
    const user = userService.createUser({
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@example.com",
      password: "pwd",
    } as any);

    expect(user.isAdmin).toBe(false);
  });

  it("accepts isAdmin set to true", () => {
    const user = userService.createUser({ ...validUser, isAdmin: true });

    expect(user.isAdmin).toBe(true);
  });

  it("assigns incremental ids", () => {
    const a = userService.createUser(validUser);
    const b = userService.createUser(validUser);

    expect(b.id).toBe(a.id + 1);
  });

  it("persists the created user so it can be retrieved", () => {
    const created = userService.createUser(validUser);
    const users = userService.listUsers();

    expect(users).toHaveLength(1);
    expect(users[0]).toEqual(created);
  });
});

describe("updateUser", () => {
  it("updates an existing user and returns the updated user", () => {
    const created = userService.createUser(validUser);
    const updated = userService.updateUser(created.id, {
      firstName: "Jane",
      lastName: "Smith",
    });

    expect(updated).not.toBeNull();
    expect(updated!.firstName).toBe("Jane");
    expect(updated!.lastName).toBe("Smith");
    expect(updated!.email).toBe("john@example.com");
  });

  it("returns null when updating a non-existent user", () => {
    const result = userService.updateUser(9999, { firstName: "Nope" });

    expect(result).toBeNull();
  });

  it("partially updates only the provided fields", () => {
    const created = userService.createUser(validUser);
    userService.updateUser(created.id, { email: "new@example.com" });

    const user = userService.getUser(created.id);
    expect(user!.email).toBe("new@example.com");
    expect(user!.firstName).toBe("John");
    expect(user!.lastName).toBe("Doe");
    expect(user!.password).toBe("secret123");
  });

  it("persists the changes", () => {
    const created = userService.createUser(validUser);
    userService.updateUser(created.id, { password: "newpassword" });

    const users = userService.listUsers();
    expect(users[0].password).toBe("newpassword");
  });
});
