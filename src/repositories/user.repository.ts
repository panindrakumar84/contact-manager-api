import pool from "@db/pool";
import { User } from "@/models/user.types";

export const createUser = async (
  user: Omit<User, "id" | "created_at" | "updated_at">
): Promise<User> => {
  const { username, email, passwordHash } = user;
  const result = await pool.query<User>(
    "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *",
    [username, email, passwordHash]
  );
  return result.rows[0];
};

export const findUserByEmail = async (email: string): Promise<User | null> => {
  const result = await pool.query<User>(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );
  return result.rows[0] || null;
};

export const findUserById = async (id: number): Promise<User | null> => {
  const result = await pool.query<User>("SELECT * FROM users WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
};
