import type { Request, Response, NextFunction } from "express";
import { pool } from "../config/db.js";
import type { User, UserId } from "../types/user.js";

const getEmail = (req: Request, res: Response): string | null => {
  const { email } = req.body;

  if (!email) {
    res.status(400).json({
      message: "Email is required",
    });

    return null;
  }

  return email;
};

export const isEmailAvailable = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const email = getEmail(req, res);

    if (!email) {
      return;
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

export const isUserExists = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const email = getEmail(req, res);

    if (!email) {
      return;
    }

    const [users] = await pool.query<User[]>(
      "SELECT * FROM users WHERE email = ?",
      [email],
    );

    if (users.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    res.locals.user = users[0];

    next();
  } catch (error) {
    next(error);
  }
};
