import type { OrdersState } from "../types/order";
import type { ProductsState } from "../types/product";

export const initialOrdersState: OrdersState = {
  items: [],
  loading: false,
  error: null,
};

export const initialProductsState: ProductsState = {
  items: [],
  loading: false,
  error: null,
};

export const ORDERS = "orders";
export const PRODUCTS = "products";
export const AUTH = "auth";

export const excludedUrls = [
  "/api/auth/login",
  "/api/auth/register",
  "/api/auth/refresh",
  "/api/auth/me",
];
