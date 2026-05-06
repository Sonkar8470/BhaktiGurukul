import { coreRequest } from "../request";
import type { EnrolmentRequestDto, EnrolmentStatusApi, Paginated } from "../types/models";

export const enrolmentsPublicApi = {
  create: (body: {
    course_id?: string;
    course_slug?: string;
    name: string;
    email: string;
    phone?: string | null;
  }) =>
    coreRequest<EnrolmentRequestDto>({ method: "POST", url: "/enrolments/requests", data: body }),
};

export const enrolmentsAdminApi = {
  list: (params?: { page?: number; limit?: number; status?: EnrolmentStatusApi }) =>
    coreRequest<Paginated<EnrolmentRequestDto>>({
      method: "GET",
      url: "/admin/enrolments/requests",
      params,
    }),

  patch: (
    id: string,
    body: { status?: EnrolmentStatusApi; admin_notes?: string | null },
  ) =>
    coreRequest<EnrolmentRequestDto>({
      method: "PATCH",
      url: `/admin/enrolments/requests/${id}`,
      data: body,
    }),
};
