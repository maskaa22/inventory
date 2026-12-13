import { createAsyncThunk } from "@reduxjs/toolkit";
import type {
  LoginCredentials,
  LoginResponse,
  RegisterCredentials,
} from "../../types/auth";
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

export const register = createAsyncThunk(
  "auth/register",
  async (credentials: RegisterCredentials) => {
    const { data } = await api.post("/api/auth/register", credentials);

    return data;
  },
);

export const getMe = createAsyncThunk("auth/getMe", async () => {
  const { data } = await api.get<LoginResponse>("/api/auth/me");

  return data.user;
});

export const logout = createAsyncThunk("auth/logout", async () => {
  const { data } = await api.post("/api/auth/logout");
  return data;
});