import { coreRequest } from "../request";
import type { ContentStatus, CourseDto, Paginated } from "../types/models";

export const coursesPublicApi = {
  list: (params?: { page?: number; limit?: number }) =>
    coreRequest<Paginated<CourseDto>>({ method: "GET", url: "/courses", params }),

  getBySlug: (slug: string) =>
    coreRequest<CourseDto>({ method: "GET", url: `/courses/by-slug/${encodeURIComponent(slug)}` }),

  getById: (id: string) => coreRequest<CourseDto>({ method: "GET", url: `/courses/${id}` }),
};

export interface SaveCoursePayload {
  slug?: string;
  title?: string;
  description?: string;
  category?: string;
  duration?: string;
  price_inr?: string;
  cover_image_url?: string | null;
  is_featured?: boolean;
  status?: ContentStatus;
  student_count?: number;
  sort_order?: number;
}

export const coursesAdminApi = {
  list: (params?: { page?: number; limit?: number; status?: ContentStatus }) =>
    coreRequest<Paginated<CourseDto>>({ method: "GET", url: "/admin/courses", params }),

  get: (id: string) => coreRequest<CourseDto>({ method: "GET", url: `/admin/courses/${id}` }),

  create: (body: SaveCoursePayload) =>
    coreRequest<CourseDto>({ method: "POST", url: "/admin/courses", data: body }),

  update: (id: string, body: Partial<SaveCoursePayload>) =>
    coreRequest<CourseDto>({ method: "PUT", url: `/admin/courses/${id}`, data: body }),

  remove: (id: string) =>
    coreRequest<{ id: string }>({ method: "DELETE", url: `/admin/courses/${id}` }),

  restore: (id: string) =>
    coreRequest<CourseDto>({ method: "PATCH", url: `/admin/courses/${id}/restore` }),
};
