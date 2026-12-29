import { coreApiClient } from "../client";
import { normalizeApiError } from "../errors";
import { coreRequest } from "../request";
import type { MediaFileDto, Paginated } from "../types/models";

export const mediaPublicApi = {
  gallery: (params?: { page?: number; limit?: number }) =>
    coreRequest<Paginated<MediaFileDto>>({ method: "GET", url: "/media/gallery", params }),

  gallerySafe: async (params?: { page?: number; limit?: number }) => {
    try {
      return await mediaPublicApi.gallery(params);
    } catch {
      return { items: [], total: 0, page: 1, limit: 24 };
    }
  },
};

export const mediaAdminApi = {
  list: (params?: { page?: number; limit?: number; file_type?: string }) =>
    coreRequest<Paginated<MediaFileDto>>({ method: "GET", url: "/admin/media", params }),

  upload: async (file: File, alt_text?: string) => {
    const fd = new FormData();
    fd.append("file", file);
    if (alt_text) fd.append("alt_text", alt_text);
    try {
      const response = await coreApiClient.post<MediaFileDto>("/admin/media/upload", fd, {
        withCredentials: true,
      });
      return response.data;
    } catch (e) {
      throw normalizeApiError(e);
    }
  },

  remove: (id: string) =>
    coreRequest<{ id: string }>({ method: "DELETE", url: `/admin/media/${id}` }),
};
