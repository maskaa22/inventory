import axios, { type CreateAxiosDefaults } from "axios";
import { handleSessionExpired } from "./auth-session";
import { excludedUrls } from "../constants";

export const apiConfig: CreateAxiosDefaults = {
  baseURL: import.meta.env.VITE_API_URL || "/",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
};

export const api = axios.create(apiConfig);
export const refreshApi = axios.create(apiConfig);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !excludedUrls.includes(originalRequest.url)
    ) {
      originalRequest._retry = true;

      try {
        await refreshApi.post("/api/auth/refresh");

        return api(originalRequest);
      } catch (refreshError) {
        handleSessionExpired();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);
