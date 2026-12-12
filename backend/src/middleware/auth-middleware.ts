import type { Request, Response, NextFunction } from "express";
import { pool } from "../config/db.js";
import type { UserId } from "../types/user.js";

export const isEmailAvailable = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const [users] = await pool.query<UserId[]>(
      "SELECT id FROM users WHERE email = ?",
      [email],
    );

    if (users.length > 0) {
      return res.status(409).json({
        message: "User with this email already exists",
      });
    }

    next();
  } catch (error) {
    next(error);
  }
};
