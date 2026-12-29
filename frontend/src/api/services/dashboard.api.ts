import { coreRequest } from "../request";
import type { ActivityLogDto, DashboardSummary, Paginated } from "../types/models";

export const dashboardAdminApi = {
  summary: () => coreRequest<DashboardSummary>({ method: "GET", url: "/admin/dashboard/summary" }),

  activity: (params?: { page?: number; limit?: number }) =>
    coreRequest<Paginated<ActivityLogDto>>({ method: "GET", url: "/admin/dashboard/activity", params }),
};
