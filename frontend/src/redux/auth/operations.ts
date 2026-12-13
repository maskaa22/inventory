import { createAsyncThunk } from "@reduxjs/toolkit";
import type { LoginCredentials, LoginResponse } from "../../types/auth";
import { api } from "../../services/api";

export const login = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials) => {
    const { data } = await api.post<LoginResponse>(
      "/api/auth/login",
      credentials,
    );

    return data.user;
  },
);