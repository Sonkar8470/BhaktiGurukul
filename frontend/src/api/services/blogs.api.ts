import { coreRequest } from "../request";
import type { BlogPostDto, ContentStatus, Paginated } from "../types/models";

export const blogsPublicApi = {
  list: (params?: { page?: number; limit?: number }) =>
    coreRequest<Paginated<BlogPostDto>>({ method: "GET", url: "/blogs", params }),

  getBySlug: (slug: string) => coreRequest<BlogPostDto>({ method: "GET", url: `/blogs/${encodeURIComponent(slug)}` }),
};

export interface SaveBlogPayload {
  title: string;
  content: Record<string, unknown>;
  category: string;
  excerpt?: string | null;
  cover_image_url?: string | null;
  tags?: string[];
  meta_title?: string | null;
  meta_description?: string | null;
  author_name?: string;
  status?: ContentStatus;
  published_at?: string | null;
  slug?: string;
}

export const blogsAdminApi = {
  list: (params?: { page?: number; limit?: number; status?: ContentStatus }) =>
    coreRequest<Paginated<BlogPostDto>>({ method: "GET", url: "/admin/blogs", params }),

  get: (id: string) => coreRequest<BlogPostDto>({ method: "GET", url: `/admin/blogs/${id}` }),

  create: (body: SaveBlogPayload) =>
    coreRequest<BlogPostDto>({ method: "POST", url: "/admin/blogs", data: body }),

  update: (id: string, body: Partial<SaveBlogPayload>) =>
    coreRequest<BlogPostDto>({ method: "PUT", url: `/admin/blogs/${id}`, data: body }),

  remove: (id: string) => coreRequest<{ id: string }>({ method: "DELETE", url: `/admin/blogs/${id}` }),

  restore: (id: string) => coreRequest<BlogPostDto>({ method: "PATCH", url: `/admin/blogs/${id}/restore` }),
};
