import axios from "axios";
import type { ApiError } from "./types";

export const normalizeApiError = (error: unknown): ApiError => {
  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED") {
      return {
        code: "TIMEOUT",
        message: "Request timed out. Please try again.",
      };
    }

    if (!error.response) {
      return {
        code: "NETWORK_ERROR",
        message: "Network error. Please check your connection.",
      };
    }

    const status = error.response.status;
    const responseData = error.response.data as { message?: string | string[] } | undefined;
    // The API sends a list when several form fields are wrong.
    const message = Array.isArray(responseData?.message)
      ? responseData.message.join(". ")
      : responseData?.message;

    return {
      code: "HTTP_ERROR",
      message: message || "Something went wrong. Please try again.",
      status,
      details: error.response.data,
    };
  }

  return {
    code: "UNKNOWN",
    message: "Unexpected error occurred.",
  };
};
