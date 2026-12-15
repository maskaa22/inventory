import type { Request, Response, NextFunction } from "express";
import { pool } from "../config/db.js";

export const getAllOrders = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const [orders] = await pool.query(`
      SELECT
        orders.id,
        orders.title,
        orders.date,
        orders.description,
        COALESCE(product_stats.productsCount, 0) AS productsCount,
        COALESCE(product_stats.totalUSD, 0) AS totalUSD,
        COALESCE(product_stats.totalUAH, 0) AS totalUAH
      FROM orders
      LEFT JOIN (
        SELECT
          products.order_id,
          COUNT(DISTINCT products.id) AS productsCount,
          SUM(CASE
            WHEN product_prices.symbol = 'USD' THEN product_prices.value
            ELSE 0
          END) AS totalUSD,
          SUM(CASE
            WHEN product_prices.symbol = 'UAH' THEN product_prices.value
            ELSE 0
          END) AS totalUAH
        FROM products
        LEFT JOIN product_prices
          ON product_prices.product_id = products.id
        GROUP BY products.order_id
      ) AS product_stats
        ON product_stats.order_id = orders.id
    `);

    res.status(200).json(orders);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const getOrderProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { orderId } = req.params;

    const [products] = await pool.query(
      `
        SELECT
          id,
          title,
          photo,
          serial_number AS serialNumber,
          status
        FROM products
        WHERE order_id = ?
      `,
      [orderId],
    );

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const deleteOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { orderId } = req.params;

    await pool.query(
      "DELETE FROM orders WHERE id = ?",
      [orderId],
    );

    res.status(204).send();
  } catch (error) {
    console.error(error);
    next(error);
  }
};