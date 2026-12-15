import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Order } from "../../types/order";
import { ORDERS, PRODUCTS } from "../../constants";
import { api } from "../../services/api";
import type { OrderProduct } from "../../types/product";

export const fetchOrders = createAsyncThunk(
  `${ORDERS}/fetchOrders`,
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get<Order[]>(`/api/${ORDERS}`);

      return data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue("Failed to fetch orders");
    }
  },
);

export const fetchOrderProducts = createAsyncThunk(
  `${ORDERS}/fetchOrderProducts`,
  async (orderId: number, { rejectWithValue }) => {
    try {
      const { data } = await api.get<OrderProduct[]>(
        `/api/${ORDERS}/${orderId}/${PRODUCTS}`,
      );

      return data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue("Failed to fetch order products");
    }
  },
);

export const deleteOrder = createAsyncThunk(
  `${ORDERS}/deleteOrder`,
  async (id: number, { rejectWithValue }) => {
    try {
      await api.delete(`/api/${ORDERS}/${id}`);
      return id;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue("Failed to delete order");
    }
  },
);