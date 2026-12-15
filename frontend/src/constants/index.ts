import type { OrdersState } from "../types/order";
import type { ProductsState } from "../types/product";

export const initialOrdersState: OrdersState = {
  items: [],
  orderProducts: {},
  loading: false,
  orderProductsLoading: false,
  error: null,
  isLoaded: false,
};

export const initialProductsState: ProductsState = {
  items: [],
  loading: false,
  error: null,
  isLoaded: false,
  loadedType: null,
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


export const RU = "ru";
export const EN = "en";