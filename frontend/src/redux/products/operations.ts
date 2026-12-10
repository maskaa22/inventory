import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Product } from "../../types/product";
import { PRODUCTS } from "../../constants";
import { api } from "../../services/api";

export const fetchProducts = createAsyncThunk(
  `${PRODUCTS}/fetchProducts`,
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get<{ products: Product[] }>("/db.json");

      return data.products;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue("Failed to fetch products");
    }
  },
);