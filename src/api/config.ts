const getBackendOrigin = (): string => {
  const configured = import.meta.env.VITE_API_URL as string | undefined;
  if (configured) return configured;

  if (import.meta.env.DEV) {
    return "http://localhost:3000";
  }

  return "https://bhaktigurukul-api.onrender.com";
};

export const API_CONFIG = {
  baseURL: getBackendOrigin().replace(/\/+$/, ""),
  authBaseURL: `${getBackendOrigin().replace(/\/+$/, "")}/auth`,
  timeoutMs: 15000,
};

export const isApiConfigured = Boolean(API_CONFIG.baseURL);
