import type { Request, Response, NextFunction } from "express";
import type { ResultSetHeader } from "mysql2";
import { pool } from "../config/db.js";
import type {
  ProductBase,
  ProductPrice,
  ProductRow,
  ProductWithPrice,
} from "../types/product.js";

export const getAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { type } = req.query;

    const selectedType = typeof type === "string" && type ? type : null;

    const [products] = await pool.query<ProductRow[]>(
      `
      SELECT
          products.*,
          product_prices.id AS price_id,
          product_prices.value,
          product_prices.symbol,
          product_prices.isDefault
        FROM products
        LEFT JOIN product_prices
          ON products.id = product_prices.product_id
        WHERE (? IS NULL OR products.type = ?)
    `,
      [selectedType, selectedType],
    );

    const formattedProducts = products.reduce<ProductWithPrice[]>(
      (acc, row) => {
        let product = acc.find((item) => item.id === row.id);

        if (!product) {
          product = {
            id: row.id,
            serial_number: row.serial_number,
            is_new: row.is_new,
            photo: row.photo,
            status: row.status,
            title: row.title,
            type: row.type,
            specification: row.specification,
            guarantee_start: row.guarantee_start,
            guarantee_end: row.guarantee_end,
            order_id: row.order_id,
            date: row.date,
            price: [],
          };

          acc.push(product);
        }

        if (row.price_id !== null) {
          const price: ProductPrice = {
            value: Number(row.value),
            symbol: row.symbol,
            isDefault: Boolean(row.isDefault),
          };

          product.price.push(price);
        }

        return acc;
      },
      [],
    );

    res.status(200).json(formattedProducts);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query<ResultSetHeader>(
      "DELETE FROM products WHERE id = ?",
      [id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
