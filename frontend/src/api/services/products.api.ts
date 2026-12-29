import { coreRequest } from "../request";
import type { ContentStatus, Paginated, ProductDto } from "../types/models";

export const productsPublicApi = {
  list: (params?: { page?: number; limit?: number }) =>
    coreRequest<Paginated<ProductDto>>({ method: "GET", url: "/products", params }),
};

export interface SaveProductPayload {
  title?: string;
  description?: string;
  category?: string;
  price_inr?: string;
  /** null = not on sale */
  old_price_inr?: string | null;
  cover_image_url?: string | null;
  status?: ContentStatus;
  sort_order?: number;
}

export const productsAdminApi = {
  list: (params?: { page?: number; limit?: number; status?: ContentStatus }) =>
    coreRequest<Paginated<ProductDto>>({ method: "GET", url: "/admin/products", params }),

  create: (body: SaveProductPayload) =>
    coreRequest<ProductDto>({ method: "POST", url: "/admin/products", data: body }),

  update: (id: string, body: Partial<SaveProductPayload>) =>
    coreRequest<ProductDto>({ method: "PUT", url: `/admin/products/${id}`, data: body }),

  remove: (id: string) =>
    coreRequest<{ id: string }>({ method: "DELETE", url: `/admin/products/${id}` }),
};
