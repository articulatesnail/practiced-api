import * as userDb from "../db/user.db";
import { User } from "../models/user.model";

export const listUsers = (): User[] => userDb.getAll();

export const getUser = (id: number): User | null =>
  userDb.getById(id) ?? null;

export const createUser = (
  data: Omit<User, "id" | "dateCreated">
): User => userDb.create(data);

export const updateUser = (
  id: number,
  data: Partial<Omit<User, "id" | "dateCreated">>
): User | null => userDb.update(id, data);

export const deleteUser = (id: number): boolean => userDb.remove(id);
