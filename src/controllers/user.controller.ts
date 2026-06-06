import { Request, Response } from "express";
import * as userService from "../services/users";

export const list = (_req: Request, res: Response) => {
  const users = userService.listUsers();
  res.json(users);
};

export const getById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid user id" });
    return;
  }

  const user = userService.getUser(id);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(user);
};

export const create = (req: Request, res: Response) => {
  const { firstName, lastName, email, password, isAdmin } = req.body;

  if (!firstName || !lastName || !email || !password) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const user = userService.createUser({
    firstName,
    lastName,
    email,
    password,
    isAdmin: isAdmin ?? false,
  });

  res.status(201).json(user);
};

export const update = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid user id" });
    return;
  }

  const user = userService.updateUser(id, req.body);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(user);
};

export const remove = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid user id" });
    return;
  }

  const deleted = userService.deleteUser(id);
  if (!deleted) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.status(204).send();
};
