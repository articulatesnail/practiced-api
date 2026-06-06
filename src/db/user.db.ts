import { User } from "../models/user.model";

let nextId = 1;
const users: User[] = [];

export const getAll = (): User[] => users;

export const getById = (id: number): User | undefined =>
  users.find((u) => u.id === id);

export const create = (
  data: Omit<User, "id" | "dateCreated">
): User => {
  const user = {
    id: nextId++,
    dateCreated: Date.now(),
    ...data,
    isAdmin: data.isAdmin ?? false,
  } as User;
  users.push(user);
  return user;
};

export const update = (
  id: number,
  data: Partial<Omit<User, "id" | "dateCreated">>
): User | null => {
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...data };
  return users[idx];
};

export const remove = (id: number): boolean => {
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return false;
  users.splice(idx, 1);
  return true;
};

export const reset = (): void => {
  users.length = 0;
  nextId = 1;
};
