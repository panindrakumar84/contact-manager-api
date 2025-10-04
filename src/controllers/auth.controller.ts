import { Request, Response, NextFunction } from "express";
import * as userService from "@services/user.service";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { username, email, password } = req.body;
    const newUser = await userService.registerUser(username, email, password);
    res.status(201).json({ message: "User registered", userId: newUser.id });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Email already registered"
    ) {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    const { token } = await userService.loginUser(email, password);
    res.json({ token });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Invalid email or password"
    ) {
      return res.status(401).json({ message: error.message });
    }
    next(error);
  }
};
