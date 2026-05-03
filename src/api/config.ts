const getBackendOrigin = (): string => {
  if (import.meta.env.DEV) {
    return "http://localhost:3001";
  }

  const hostname = window.location.hostname;
  const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1";

  if (isLocalhost) {
    return "http://localhost:3001";
  }

  return window.location.origin;
};

export const API_CONFIG = {
  baseURL: getBackendOrigin().replace(/\/+$/, ""),
  authBaseURL: `${getBackendOrigin().replace(/\/+$/, "")}/auth`,
  timeoutMs: 15000,
};

export const isApiConfigured = Boolean(API_CONFIG.baseURL);
