import { FileText, GraduationCap, ShoppingBag, Calendar, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { dashboardAdminApi } from "@/api/index";
import { useQuery } from "@tanstack/react-query";

function resourceIcon(kind: string) {
  if (kind.includes("course")) return GraduationCap;
  if (kind === "product" || kind === "order") return ShoppingBag;
  if (kind.includes("event")) return Calendar;
  return FileText;
}

function actionLabel(kind: string, action: string) {
  return `${action} · ${kind.replace(/_/g, " ")}`;
}

const AdminActivity = () => {
  const { data, isPending } = useQuery({
    queryKey: ["admin", "dashboard", "activity"],
    queryFn: () => dashboardAdminApi.activity({ page: 1, limit: 12 }),
  });

  const items = data?.items ?? [];

  return (
    <div className="bg-card rounded-xl border border-border shadow-soft">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <h2 className="text-lg font-heading font-semibold text-foreground">Recent Activity</h2>
      </div>

      <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-2.5 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider font-body">
        <span>Activity</span>
        <span>Date</span>
        <span>Actions</span>
      </div>

      <div className="divide-y divide-border">
        {isPending && (
          <div className="px-5 py-6 text-sm text-muted-foreground font-body">Loading activity…</div>
        )}
        {!isPending && items.length === 0 && (
          <div className="px-5 py-6 text-sm text-muted-foreground font-body">No activity yet.</div>
        )}
        {!isPending && items.map((item) => {
          const Icon = resourceIcon(item.resource_type);
          const title = actionLabel(item.resource_type, item.action);
          const date = new Date(item.created_at).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
          return (
            <div key={item.id} className="grid grid-cols-[1fr_auto_auto] gap-4 items-center px-5 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <span className="text-sm font-medium text-foreground block truncate">{title}</span>
                  {item.resource_title ? (
                    <p className="text-xs text-muted-foreground truncate">{item.resource_title}</p>
                  ) : null}
                </div>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{date}</span>
              <button type="button" aria-label="open" className="p-1.5 rounded hover:bg-secondary transition-colors opacity-60">
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminActivity;
