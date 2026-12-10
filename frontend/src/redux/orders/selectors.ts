import type { RootState } from "../store";

export const selectOrders = (state: RootState) => state.orders.items;

export const selectOrdersLoading = (state: RootState) => state.orders.loading;

export const selectOrdersError = (state: RootState) => state.orders.error;
