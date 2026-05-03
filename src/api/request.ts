import type { AxiosRequestConfig } from "axios";
import { apiClient } from "./client";
import { normalizeApiError } from "./errors";

export const apiRequest = async <T>(config: AxiosRequestConfig): Promise<T> => {
  try {
    const response = await apiClient.request<T>(config);
    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};
