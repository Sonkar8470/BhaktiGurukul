import { useState } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { Inbox } from "lucide-react";
import { enrolmentsAdminApi } from "@/api/index";
import type { ApiError, EnrolmentRequestDto, EnrolmentStatusApi } from "@/api/index";
import AdminLayout from "@/components/admin/AdminLayout";
import AdminNotes from "@/components/admin/AdminNotes";
import AdminPager from "@/components/admin/AdminPager";
import ContactLinks from "@/components/admin/ContactLinks";
import { selectClass } from "@/components/admin/FormField";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const LIMIT = 20;
const STATUSES: { value: EnrolmentStatusApi; label: string }[] = [
  { value: "pending", label: "New" },
  { value: "confirmed", label: "Confirmed" },
  { value: "waitlisted", label: "Waiting list" },
  { value: "rejected", label: "Rejected" },
];

const AdminEnrolments = () => {
  const qc = useQueryClient();
  const [status, setStatus] = useState<EnrolmentStatusApi | "all">("pending");
  const [page, setPage] = useState(1);
  const [savingId, setSavingId] = useState<string | null>(null);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["admin", "enrolments", status, page],
    queryFn: () => enrolmentsAdminApi.list({ page, limit: LIMIT, status: status === "all" ? undefined : status }),
    placeholderData: keepPreviousData,
  });

  const refresh = () => qc.invalidateQueries({ queryKey: ["admin"] });

  const changeStatus = async (item: EnrolmentRequestDto, next: EnrolmentStatusApi) => {
    setSavingId(item.id);
    try {
      await enrolmentsAdminApi.patch(item.id, { status: next });
      toast({
        title: `${item.name}: ${STATUSES.find((s) => s.value === next)?.label}`,
        description: "They are not told automatically. Please email or call them.",
      });
      // The last item on a page can leave this list, so go back to a page that exists.
      if (status !== "all" && data?.items.length === 1 && page > 1) setPage(page - 1);
      await refresh();
    } catch (error) {
      toast({ title: "Status not changed", description: (error as ApiError).message, variant: "destructive" });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <AdminLayout>
      <main className="p-4 sm:p-6 space-y-5 max-w-5xl">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Enrolment Requests</h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            Sent from the Enroll button on the Courses page.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {[...STATUSES, { value: "all" as const, label: "All" }].map((s) => (
            <Button
              key={s.value}
              size="sm"
              variant={status === s.value ? "default" : "outline"}
              aria-pressed={status === s.value}
              onClick={() => {
                setStatus(s.value);
                setPage(1);
              }}
            >
              {s.label}
            </Button>
          ))}
        </div>

        {isPending ? (
          <p className="text-sm text-muted-foreground font-body py-12 text-center">Loading…</p>
        ) : isError ? (
          <div className="py-12 text-center space-y-3 font-body text-sm text-muted-foreground">
            <p>Could not load the requests.</p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        ) : data.items.length === 0 ? (
          <div className="bg-card rounded-xl border border-border p-12 text-center">
            <Inbox className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <p className="font-body text-sm text-muted-foreground">
              {status === "pending" ? "No new requests." : "No requests here."}
            </p>
          </div>
        ) : (
          <>
            <ul className="space-y-3">
              {data.items.map((item) => (
                <li key={item.id} className="bg-card rounded-xl border border-border p-4 sm:p-5 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-body font-semibold text-foreground break-words">{item.name}</h2>
                      <p className="font-body text-sm text-muted-foreground break-words">
                        {item.course?.title ?? "Course removed"} · {new Date(item.created_at).toLocaleString()}
                      </p>
                    </div>
                    <select
                      aria-label={`Status for ${item.name}`}
                      className={`${selectClass} sm:w-40 shrink-0`}
                      value={item.status}
                      disabled={savingId === item.id}
                      onChange={(e) => changeStatus(item, e.target.value as EnrolmentStatusApi)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <ContactLinks
                    email={item.email}
                    phone={item.phone}
                    subject={`Your request for ${item.course?.title ?? "our course"}`}
                  />
                  <AdminNotes
                    id={item.id}
                    notes={item.admin_notes}
                    onSave={async (admin_notes) => {
                      await enrolmentsAdminApi.patch(item.id, { admin_notes });
                      await refresh();
                    }}
                  />
                </li>
              ))}
            </ul>
            <AdminPager page={page} limit={LIMIT} total={data.total} onPageChange={setPage} />
          </>
        )}
      </main>
    </AdminLayout>
  );
};

export default AdminEnrolments;
