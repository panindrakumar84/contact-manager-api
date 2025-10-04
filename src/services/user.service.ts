import dotenv from "dotenv";
import bcrypt from "bcrypt";
import {
  createUser,
  findUserByEmail,
  findUserById,
} from "@/repositories/user.repository";
import { User } from "@/models/user.types";
import jwt from "jsonwebtoken";

dotenv.config();

export const registerUser = async (
  username: string,
  email: string,
  password: string
): Promise<User> => {
  // check if user exists
  const existingUser = await findUserByEmail(email);
  if (existingUser) throw new Error("Email already registered");

  // Hash password
  const saltRounds = 10;
  const passwordHash = await bcrypt.hash(password, saltRounds);

  // Create user
  return createUser({ username, email, passwordHash });
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  return findUserByEmail(email);
};

export const getUserById = async (id: number): Promise<User | null> => {
  return findUserById(id);
};

export const loginUser = async (
  email: string,
  password: string
): Promise<{ token: string }> => {
  const user = await findUserByEmail(email);

  if (!user) throw new Error("Invalid email or password");

  const isPasswordValid = await bcrypt.compare(
    password,
    (user as any).password_hash
  );
  if (!isPasswordValid) throw new Error("Invalid email or password");

  // create jwt payload
  const payload = { userId: user.id, username: user.username };

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not set");
  }

  const token = jwt.sign(payload, secret, { expiresIn: "1d" });

  return { token };
};
