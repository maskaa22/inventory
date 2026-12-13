import { pool } from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { RegisterUser, User } from "../types/user.js";
import type { RefreshToken } from "../types/token.js";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

if (!ACCESS_SECRET || !REFRESH_SECRET) {
  throw new Error("JWT secrets are not configured");
}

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

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, ACCESS_SECRET) as jwt.JwtPayload & {
    userId: number;
  };
};
export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, REFRESH_SECRET) as jwt.JwtPayload & {
    userId: number;
  };
};

export const getUserByEmail = async (email: string) => {
  const [users] = await pool.query<User[]>(
    "SELECT * FROM users WHERE email = ?",
    [email],
  );

  return users[0] || null;
};

export const getUserById = async (userId: number) => {
  const [users] = await pool.query<User[]>("SELECT * FROM users WHERE id = ?", [
    userId,
  ]);

  return users[0] || null;
};

export const getPublicUser = (user: User) => {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

export const deleteRefreshToken = async (refreshToken: string) => {
  await pool.query("DELETE FROM refresh_tokens WHERE token = ?", [
    refreshToken,
  ]);
};

export const getRefreshToken = async (refreshToken: string) => {
  const [tokens] = await pool.query<RefreshToken[]>(
    "SELECT * FROM refresh_tokens WHERE token = ?",
    [refreshToken],
  );

  return tokens[0] || null;
};
