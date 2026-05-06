import axios from "axios";
import type { AxiosInstance } from "axios";
import { API_CONFIG } from "./config";

export interface RequestConfigWithAuthControl {
  _retry?: boolean;
  skipAuthRefresh?: boolean;
}

const refreshClient = axios.create({
  baseURL: API_CONFIG.authBaseURL,
  timeout: API_CONFIG.timeoutMs,
  withCredentials: true,
});

function attachRefreshInterceptor(instance: AxiosInstance) {
  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config as (typeof error.config &
        RequestConfigWithAuthControl) &
        undefined;

      const status = error.response?.status as number | undefined;
      const requestUrl = originalRequest?.url || "";
      const isRefreshRequest = requestUrl.includes("/refresh");
      const shouldSkipRefresh = Boolean(originalRequest?.skipAuthRefresh);
      const isPublicAuthRequest =
        requestUrl.includes("/login") ||
        requestUrl.includes("/verify-email-otp") ||
        requestUrl.includes("/resend-email-otp") ||
        requestUrl.includes("/forgot-pin") ||
        requestUrl.includes("/reset-pin") ||
        shouldSkipRefresh ||
        isRefreshRequest;

      if (!originalRequest || status !== 401 || originalRequest._retry || isPublicAuthRequest) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        await refreshClient.post("/refresh");
        return instance.request(originalRequest);
      } catch {
        return Promise.reject(error);
      }
    },
  );
}

/** Auth endpoints: `/auth/...` */
export const apiClient = axios.create({
  baseURL: API_CONFIG.authBaseURL,
  timeout: API_CONFIG.timeoutMs,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

/** App API: `/blogs`, `/admin/...`, etc. Same cookie/session refresh behaviour. */
export const coreApiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeoutMs,
  withCredentials: true,
});

attachRefreshInterceptor(apiClient);
attachRefreshInterceptor(coreApiClient);
