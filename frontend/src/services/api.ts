import axios, { type CreateAxiosDefaults } from "axios";
import { handleSessionExpired } from "./auth-session";

export const apiConfig: CreateAxiosDefaults = {
  baseURL: "/",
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
      originalRequest.url !== "/api/auth/login" &&
      originalRequest.url !== "/api/auth/register" &&
      originalRequest.url !== "/api/auth/refresh"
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
