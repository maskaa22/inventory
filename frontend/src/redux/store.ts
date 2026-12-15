import { configureStore } from "@reduxjs/toolkit";
import ordersReducer from "./orders/slice";
import productsReducer from "./products/slice";
import authReducer, { clearAuth } from "./auth/slice";
import { AUTH, ORDERS, PRODUCTS } from "../constants";
import { setSessionExpiredHandler } from "../services/auth-session";

export const store = configureStore({
  reducer: {
    [ORDERS]: ordersReducer,
    [PRODUCTS]: productsReducer,
    [AUTH]: authReducer,
  },
});

setSessionExpiredHandler(() => {
  store.dispatch(clearAuth());
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
