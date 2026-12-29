import { coreRequest } from "../request";
import type { SiteSettingDto } from "../types/models";

export const settingsPublicApi = {
  getPublic: () => coreRequest<Record<string, unknown>>({ method: "GET", url: "/settings/public" }),
};

export const settingsAdminApi = {
  list: () => coreRequest<SiteSettingDto[]>({ method: "GET", url: "/admin/settings" }),

  get: (key: string) =>
    coreRequest<SiteSettingDto>({ method: "GET", url: `/admin/settings/${encodeURIComponent(key)}` }),

  upsert: (
    key: string,
    body: {
      value: Record<string, unknown>;
      description?: string | null;
      is_public?: boolean;
    },
  ) =>
    coreRequest<SiteSettingDto>({
      method: "PUT",
      url: `/admin/settings/${encodeURIComponent(key)}`,
      data: body,
    }),
};
