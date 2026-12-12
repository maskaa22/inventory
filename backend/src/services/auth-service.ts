import { pool } from "../config/db.js";
import bcrypt from "bcrypt";
import type { RegisterUser } from "../types/user.js";

export const registerUser = async (userData: RegisterUser) => {
  const { name, email, password } = userData;

  const passwordHash = await bcrypt.hash(password, 10);

  await pool.query(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name, email, passwordHash],
  );
};
