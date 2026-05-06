import { coreRequest } from "../request";
import type { ContactSubmissionDto, Paginated } from "../types/models";

export const contactPublicApi = {
  submit: (body: {
    name: string;
    email: string;
    phone?: string | null;
    subject: string;
    message: string;
  }) => coreRequest<ContactSubmissionDto>({ method: "POST", url: "/contact/submissions", data: body }),
};

export const contactAdminApi = {
  list: (params?: { page?: number; limit?: number; unread_only?: boolean }) =>
    coreRequest<Paginated<ContactSubmissionDto>>({
      method: "GET",
      url: "/admin/contact/submissions",
      params,
    }),

  patch: (
    id: string,
    body: { is_read?: boolean; admin_notes?: string | null },
  ) =>
    coreRequest<ContactSubmissionDto>({
      method: "PATCH",
      url: `/admin/contact/submissions/${id}`,
      data: body,
    }),
};
