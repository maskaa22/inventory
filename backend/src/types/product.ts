import type { RowDataPacket } from "mysql2";

export type ProductStatus = "available" | "in_repair";

export interface ProductBase {
  id: number;
  serial_number: number;
  is_new: number;
  photo: string | null;
  title: string;
  type: string;
  specification: string | null;
  guarantee_start: Date | null;
  guarantee_end: Date | null;
  order_id: number;
  date: Date;
  status: ProductStatus;
}

export interface ProductPrice {
  value: number | null;
  symbol: string | null;
  isDefault: boolean;
}

export interface ProductRow extends ProductBase, RowDataPacket {
  price_id: number | null;
  price: ProductPrice[];
}
export interface ProductWithPrice extends ProductBase {
  price: ProductPrice[];
}

export interface ProductApi {
  id: number;
  serialNumber: number;
  isNew: number;
  photo: string | null;
  status: ProductStatus;
  title: string;
  type: string;
  specification: string | null;
  guarantee_start: Date | null;
  guarantee_end: Date | null;
  order_id: number;
  date: Date;
  price: ProductPrice[];
}
