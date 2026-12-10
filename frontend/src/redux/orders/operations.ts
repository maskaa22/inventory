import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Order } from "../../types/order";
import { ORDERS } from "../../constants";
import { api } from "../../services/api";

export const fetchOrders = createAsyncThunk(
  `${ORDERS}/fetchOrders`,
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get<{ orders: Order[] }>("/db.json");

      return data.orders;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue("Failed to fetch orders");
    }
  },
);
