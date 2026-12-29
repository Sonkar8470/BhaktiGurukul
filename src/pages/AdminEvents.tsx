import { useState, useMemo } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Plus, Pencil, Trash2, ExternalLink, Filter, Calendar } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { eventsAdminApi } from "@/api/index";
import type { EventDto } from "@/api/index";
import EventFormDialog from "@/components/admin/EventFormDialog";
import { siteUrl } from "@/lib/siteUrl";
import { toast } from "@/hooks/use-toast";

const AdminEvents = () => {
  const qc = useQueryClient();
  const { data, isPending } = useQuery({
    queryKey: ["admin", "events"],
    queryFn: () => eventsAdminApi.list({ page: 1, limit: 120 }),
  });

  const rows = data?.items ?? [];
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  /** undefined = form closed, null = new event */
  const [editing, setEditing] = useState<EventDto | null>();

  const filtered = useMemo(() => {
    let list = [...rows];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q),
      );
    }
    if (statusFilter !== "all") {
      list = list.filter((e) => e.status === statusFilter);
    }
    return list;
  }, [rows, search, statusFilter]);

  const openPublic = () => {
    window.open(siteUrl("/events"), "_blank", "noopener,noreferrer");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this event?")) return;
    try {
      await eventsAdminApi.remove(id);
      await qc.invalidateQueries({ queryKey: ["admin", "events"] });
      toast({ title: "Event removed" });
    } catch {
      toast({ title: "Delete failed", variant: "destructive" });
    }
  };

  return (
    <AdminLayout>
      <main className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Events</h1>
            <p className="text-sm text-muted-foreground font-body mt-1">
              Published events appear on the Events page.
            </p>
          </div>
          <Button className="gap-2" type="button" onClick={() => setEditing(null)}>
            <Plus className="w-4 h-4" /> New Event
          </Button>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or description..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm border border-border rounded-lg px-3 py-2 bg-background"
            >
              <option value="all">All status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <Button variant="secondary" type="button" onClick={openPublic} className="gap-2 ml-auto">
            <ExternalLink className="w-4 h-4" />
            Public calendar
          </Button>
        </div>

        {isPending ? (
          <p className="text-muted-foreground text-sm">Loading…</p>
        ) : (
          <div className="bg-card border border-border rounded-xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-muted/30 text-left text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="p-3 font-medium">Title</th>
                  <th className="p-3 font-medium">Type</th>
                  <th className="p-3 font-medium">When</th>
                  <th className="p-3 font-medium">Status</th>
                  <th className="p-3 font-medium w-[100px]" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-body">
                {filtered.map((e) => (
                  <tr key={e.id} className="hover:bg-muted/20">
                    <td className="p-3 font-medium text-foreground">{e.title}</td>
                    <td className="p-3 capitalize text-muted-foreground">{e.event_type}</td>
                    <td className="p-3 text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(e.start_date).toLocaleString()}
                      </span>
                    </td>
                    <td className="p-3">
                      <Badge variant="outline" className="text-[10px] capitalize">{e.status}</Badge>
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <button
                        type="button"
                        aria-label={`Edit ${e.title}`}
                        className="p-1.5 rounded hover:bg-secondary"
                        onClick={() => setEditing(e)}
                      >
                        <Pencil className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${e.title}`}
                        className="p-1.5 rounded hover:bg-destructive/10"
                        onClick={() => handleDelete(e.id)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!filtered.length ? (
              <p className="p-8 text-center text-muted-foreground text-sm">No events match your filters.</p>
            ) : null}
          </div>
        )}
      </main>
      {editing !== undefined && <EventFormDialog event={editing} onClose={() => setEditing(undefined)} />}
    </AdminLayout>
  );
};

export default AdminEvents;
