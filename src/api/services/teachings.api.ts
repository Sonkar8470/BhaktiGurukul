import { coreRequest } from "../request";
import type { Paginated, TeachingDto, TeachingType } from "../types/models";

export const teachingsPublicApi = {
  list: (params?: { page?: number; limit?: number }) =>
    coreRequest<Paginated<TeachingDto>>({ method: "GET", url: "/teachings", params }),

  getBySlug: (slug: string) =>
    coreRequest<TeachingDto>({
      method: "GET",
      url: `/teachings/by-slug/${encodeURIComponent(slug)}`,
    }),

  getById: (id: string) => coreRequest<TeachingDto>({ method: "GET", url: `/teachings/${id}` }),
};

export interface SaveTeachingPayload {
  slug?: string;
  title?: string;
  type?: TeachingType;
  description?: string | null;
  thumbnail_url?: string | null;
  resource_url?: string | null;
  duration_minutes?: number | null;
  is_featured?: boolean;
  status?: string;
  sort_order?: number;
}

export const teachingsAdminApi = {
  list: (params?: { page?: number; limit?: number; status?: string }) =>
    coreRequest<Paginated<TeachingDto>>({ method: "GET", url: "/admin/teachings", params }),

  get: (id: string) => coreRequest<TeachingDto>({ method: "GET", url: `/admin/teachings/${id}` }),

  create: (body: SaveTeachingPayload) =>
    coreRequest<TeachingDto>({ method: "POST", url: "/admin/teachings", data: body }),

  update: (id: string, body: Partial<SaveTeachingPayload>) =>
    coreRequest<TeachingDto>({ method: "PUT", url: `/admin/teachings/${id}`, data: body }),

  remove: (id: string) =>
    coreRequest<{ id: string }>({ method: "DELETE", url: `/admin/teachings/${id}` }),

  restore: (id: string) =>
    coreRequest<TeachingDto>({ method: "PATCH", url: `/admin/teachings/${id}/restore` }),
};
