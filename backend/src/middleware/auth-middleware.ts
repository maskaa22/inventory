import type { Request, Response, NextFunction } from "express";
import { pool } from "../config/db.js";

import type { UserId } from "../types/user.js";
import { getUserByEmail, getUserById, verifyAccessToken } from "../services/auth-service.js";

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

    const user = await getUserByEmail(email);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    res.locals.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const decoded = verifyAccessToken(accessToken);

    const user = await getUserById(decoded.userId);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    res.locals.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired access token",
    });
  }
};
