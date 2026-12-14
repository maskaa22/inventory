import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Product } from "../../types/product";
import { PRODUCTS } from "../../constants";
import { api } from "../../services/api";

export const fetchProducts = createAsyncThunk(
  `${PRODUCTS}/fetchProducts`,
  async (type: string, { rejectWithValue }) => {
    try {
      const { data } = await api.get<Product[]>(`/api/${PRODUCTS}`, {
        params: { type },
      });

      return data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue("Failed to fetch products");
    }
  },
);
