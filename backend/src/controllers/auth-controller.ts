import type { Request, Response, NextFunction } from "express";
import { registerUser } from "../services/auth-service.js";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Fields are required",
      });
    }

    await registerUser({ name, email, password });

    return res.status(201).json({
      message: "Thank you for registering! Please log in.",
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
