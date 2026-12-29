import { useQuery } from "@tanstack/react-query";
import { dashboardAdminApi } from "@/api/index";

/** New enrolment requests, new orders and unread messages. Checked again every minute. */
export function useInboxCounts() {
  const { data } = useQuery({
    queryKey: ["admin", "dashboard", "summary"],
    queryFn: () => dashboardAdminApi.summary(),
    refetchInterval: 60_000,
  });
  return {
    enrolments: data?.enrolments.pending ?? 0,
    // An older server does not send this yet.
    orders: data?.orders?.pending ?? 0,
    messages: data?.contact.unread ?? 0,
  };
}
