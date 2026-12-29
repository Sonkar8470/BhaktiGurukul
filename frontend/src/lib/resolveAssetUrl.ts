import { API_CONFIG } from "@/api/config";

/** Turn relative `/uploads/...` into absolute URLs for `<img src>`. */
export function resolveAssetUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  if (path.startsWith("http")) return path;
  const base = API_CONFIG.baseURL.replace(/\/+$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}
