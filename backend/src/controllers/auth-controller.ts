import type { Request, Response, NextFunction } from "express";
import {
  comparePassword,
  deleteRefreshToken,
  generateTokenPair,
  getPublicUser,
  getRefreshToken,
  registerUser,
  saveRefreshToken,
  verifyRefreshToken,
} from "../services/auth-service.js";
import type { User } from "../types/user.js";
import type { TokenPair } from "../types/token.js";

const isProduction = process.env.NODE_ENV === "production";

const setAuthCookies = (res: Response, tokens: TokenPair) => {
  res.cookie("accessToken", tokens.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: (isProduction ? "none" : "lax") as "none" | "lax",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: (isProduction ? "none" : "lax") as "none" | "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, email, password } = req.body;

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

    const userToReturn = getPublicUser(user);

    const { accessToken, refreshToken } = generateTokenPair(user.id);

    await saveRefreshToken(user.id, refreshToken);

    setAuthCookies(res, { accessToken, refreshToken });

    return res.status(200).json({
      user: userToReturn,
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user: User = res.locals.user;

    const userToReturn = getPublicUser(user);

    return res.status(200).json({
      user: userToReturn,
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      await deleteRefreshToken(refreshToken);
    }

    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: (isProduction ? "none" : "lax") as "none" | "lax",
    });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: (isProduction ? "none" : "lax") as "none" | "lax",
    });

    return res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token not found",
      });
    }

    const decoded = verifyRefreshToken(refreshToken);
    const savedToken = await getRefreshToken(refreshToken);

    if (!savedToken || savedToken.user_id !== decoded.userId) {
      return res.status(401).json({
        message: "Invalid refresh token",
      });
    }

    const { accessToken, refreshToken: newRefreshToken } = generateTokenPair(
      decoded.userId,
    );

    await saveRefreshToken(decoded.userId, newRefreshToken);

    await deleteRefreshToken(refreshToken);

    setAuthCookies(res, {
      accessToken,
      refreshToken: newRefreshToken,
    });

    return res.status(200).json({
      message: "Tokens refreshed successfully",
    });
  } catch (error) {
    next(error);
  }
};
