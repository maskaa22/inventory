import type { Request, Response, NextFunction } from "express";
import {
  comparePassword,
  generateTokenPair,
  registerUser,
  saveRefreshToken,
} from "../services/auth-service.js";
import type { User } from "../types/user.js";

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

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user: User = res.locals.user;

    const { password } = req.body;

    const isPasswordValid = await comparePassword(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const userToReturn = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    const { accessToken, refreshToken } = generateTokenPair(user.id);

    await saveRefreshToken(user.id, refreshToken);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      user: userToReturn,
    });
  } catch (error) {
    next(error);
  }
};
