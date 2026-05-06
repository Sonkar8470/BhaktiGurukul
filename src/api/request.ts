import type { AxiosRequestConfig } from "axios";
import { apiClient, coreApiClient } from "./client";
import { normalizeApiError } from "./errors";
import type { RequestConfigWithAuthControl } from "./client";

type ApiRequestConfig = AxiosRequestConfig & RequestConfigWithAuthControl;

export const apiRequest = async <T>(config: ApiRequestConfig): Promise<T> => {
  try {
    const response = await apiClient.request<T>(config);
    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const coreRequest = async <T>(config: ApiRequestConfig): Promise<T> => {
  try {
    const response = await coreApiClient.request<T>(config);
    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};
