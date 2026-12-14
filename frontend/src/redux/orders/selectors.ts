import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import { selectProducts } from "../products/selectors";

export const selectOrders = (state: RootState) => state.orders.items;

export const selectOrdersLoading = (state: RootState) => state.orders.loading;

export const selectOrdersError = (state: RootState) => state.orders.error;

export const selectOrdersWithProducts = createSelector(
  [selectOrders, selectProducts],
  (orders, products) =>
    orders.map((order) => ({
      ...order,
      products: products.filter((product) => product.order_id === order.id),
    })),
);
