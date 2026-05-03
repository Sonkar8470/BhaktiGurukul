import axios from "axios";
import { API_CONFIG } from "./config";

export const apiClient = axios.create({
  baseURL: API_CONFIG.authBaseURL,
  timeout: API_CONFIG.timeoutMs,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const refreshClient = axios.create({
  baseURL: API_CONFIG.authBaseURL,
  timeout: API_CONFIG.timeoutMs,
  withCredentials: true,
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as (typeof error.config & { _retry?: boolean }) | undefined;
    const status = error.response?.status as number | undefined;
    const requestUrl = originalRequest?.url || "";
    const isRefreshRequest = requestUrl.includes("/refresh");
    const isPublicAuthRequest =
      requestUrl.includes("/login") ||
      requestUrl.includes("/verify-email-otp") ||
      requestUrl.includes("/resend-email-otp") ||
      requestUrl.includes("/forgot-pin") ||
      requestUrl.includes("/reset-pin") ||
      isRefreshRequest;

    if (!originalRequest || status !== 401 || originalRequest._retry || isPublicAuthRequest) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      await refreshClient.post("/refresh");
      return apiClient(originalRequest);
    } catch {
      return Promise.reject(error);
    }
  },
);
