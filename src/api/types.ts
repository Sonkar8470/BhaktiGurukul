export type ApiErrorCode = "NETWORK_ERROR" | "TIMEOUT" | "HTTP_ERROR" | "UNKNOWN";

export interface ApiError {
  code: ApiErrorCode;
  message: string;
  status?: number;
  details?: unknown;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
