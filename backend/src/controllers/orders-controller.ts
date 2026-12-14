import type { Request, Response, NextFunction } from "express";
import { pool } from "../config/db.js";

export const getAllOrders = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const [orders] = await pool.query("SELECT id, title, date, description FROM orders");

    res.status(200).json(orders);
  } catch (error) {
    console.error(error);
    next(error);
  }
};
