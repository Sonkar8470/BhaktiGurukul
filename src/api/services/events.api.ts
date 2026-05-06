import { coreRequest } from "../request";
import type { EventDto, EventStatus, Paginated } from "../types/models";

export const eventsPublicApi = {
  list: (params?: { page?: number; limit?: number }) =>
    coreRequest<Paginated<EventDto>>({ method: "GET", url: "/events", params }),

  getBySlug: (slug: string) =>
    coreRequest<EventDto>({ method: "GET", url: `/events/by-slug/${encodeURIComponent(slug)}` }),

  getById: (id: string) => coreRequest<EventDto>({ method: "GET", url: `/events/${id}` }),
};

export interface SaveEventPayload {
  slug?: string;
  title?: string;
  description?: string;
  event_type?: string;
  start_date?: string;
  end_date?: string | null;
  location?: string | null;
  cover_image_url?: string | null;
  capacity?: number | null;
  registration_link?: string | null;
  status?: EventStatus;
}

export const eventsAdminApi = {
  list: (params?: { page?: number; limit?: number; status?: EventStatus }) =>
    coreRequest<Paginated<EventDto>>({ method: "GET", url: "/admin/events", params }),

  get: (id: string) => coreRequest<EventDto>({ method: "GET", url: `/admin/events/${id}` }),

  create: (body: SaveEventPayload) =>
    coreRequest<EventDto>({ method: "POST", url: "/admin/events", data: body }),

  update: (id: string, body: Partial<SaveEventPayload>) =>
    coreRequest<EventDto>({ method: "PUT", url: `/admin/events/${id}`, data: body }),

  remove: (id: string) =>
    coreRequest<{ id: string }>({ method: "DELETE", url: `/admin/events/${id}` }),

  restore: (id: string) =>
    coreRequest<EventDto>({ method: "PATCH", url: `/admin/events/${id}/restore` }),
};
