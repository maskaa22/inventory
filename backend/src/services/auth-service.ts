import { pool } from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { RegisterUser } from "../types/user.js";
import { createHash } from "node:crypto";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

export const registerUser = async (userData: RegisterUser) => {
  const { name, email, password } = userData;

  const passwordHash = await bcrypt.hash(password, 10);

  await pool.query(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name, email, passwordHash],
  );
};

export const comparePassword = async (
  password: string,
  passwordHash: string,
): Promise<boolean> => {
  return await bcrypt.compare(password, passwordHash);
};

export const generateTokenPair = (userId: number) => {
  if (!ACCESS_SECRET || !REFRESH_SECRET) {
    throw new Error("JWT secrets are not configured");
  }

  const accessToken = jwt.sign({ userId }, ACCESS_SECRET, { expiresIn: "15m" });

  const refreshToken = jwt.sign({ userId }, REFRESH_SECRET, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
};

export const saveRefreshToken = async (
  userId: number,
  refreshToken: string,
) => {
  await pool.query(
    "INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY))",
    [userId, refreshToken],
  );
};
