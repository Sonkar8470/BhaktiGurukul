import { useState } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { Package } from "lucide-react";
import { ordersAdminApi } from "@/api/index";
import type { ApiError, OrderDto, OrderStatusApi } from "@/api/index";
import AdminLayout from "@/components/admin/AdminLayout";
import AdminNotes from "@/components/admin/AdminNotes";
import AdminPager from "@/components/admin/AdminPager";
import ContactLinks from "@/components/admin/ContactLinks";
import { selectClass } from "@/components/admin/FormField";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { formatInr } from "@/lib/formatInr";

const LIMIT = 20;
const STATUSES: { value: OrderStatusApi; label: string }[] = [
  { value: "pending", label: "New" },
  { value: "confirmed", label: "Confirmed" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

const AdminOrders = () => {
  const qc = useQueryClient();
  const [status, setStatus] = useState<OrderStatusApi | "all">("pending");
  const [page, setPage] = useState(1);
  const [savingId, setSavingId] = useState<string | null>(null);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["admin", "orders", status, page],
    queryFn: () => ordersAdminApi.list({ page, limit: LIMIT, status: status === "all" ? undefined : status }),
    placeholderData: keepPreviousData,
  });

  const refresh = () => qc.invalidateQueries({ queryKey: ["admin"] });

  const changeStatus = async (item: OrderDto, next: OrderStatusApi) => {
    setSavingId(item.id);
    try {
      await ordersAdminApi.patch(item.id, { status: next });
      toast({
        title: `Order ${item.order_number}: ${STATUSES.find((s) => s.value === next)?.label}`,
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
          <h1 className="text-2xl font-heading font-bold text-foreground">Orders</h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            Sent from the shop cart. No payment is taken online, so contact the buyer to arrange it.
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
            <p>Could not load the orders.</p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        ) : data.items.length === 0 ? (
          <div className="bg-card rounded-xl border border-border p-12 text-center">
            <Package className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <p className="font-body text-sm text-muted-foreground">
              {status === "pending" ? "No new orders." : "No orders here."}
            </p>
          </div>
        ) : (
          <>
            <ul className="space-y-3">
              {data.items.map((item) => (
                <li key={item.id} className="bg-card rounded-xl border border-border p-4 sm:p-5 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-body font-semibold text-foreground break-words">
                        Order {item.order_number} · {item.name}
                      </h2>
                      <p className="font-body text-sm text-muted-foreground break-words">
                        {new Date(item.created_at).toLocaleString()}
                      </p>
                    </div>
                    <select
                      aria-label={`Status for order ${item.order_number}`}
                      className={`${selectClass} sm:w-40 shrink-0`}
                      value={item.status}
                      disabled={savingId === item.id}
                      onChange={(e) => changeStatus(item, e.target.value as OrderStatusApi)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <ul className="divide-y divide-border rounded-lg border border-border px-3 font-body text-sm">
                    {item.items.map((line) => (
                      <li key={line.id} className="flex justify-between gap-4 py-2">
                        <span className="min-w-0 break-words">
                          {line.quantity} × {line.title}
                        </span>
                        <span className="shrink-0 text-muted-foreground">
                          {formatInr(String(Number(line.price_inr) * line.quantity))}
                        </span>
                      </li>
                    ))}
                    <li className="flex justify-between gap-4 py-2 font-semibold">
                      <span>Total</span> <span>{formatInr(item.total_inr)}</span>
                    </li>
                  </ul>
                  <p className="whitespace-pre-line break-words font-body text-sm">
                    <span className="text-muted-foreground">Deliver to: </span>
                    {item.address}
                  </p>
                  <ContactLinks
                    email={item.email}
                    phone={item.phone}
                    subject={`Your Bhaktigurukul order ${item.order_number}`}
                  />
                  <AdminNotes
                    id={item.id}
                    notes={item.admin_notes}
                    onSave={async (admin_notes) => {
                      await ordersAdminApi.patch(item.id, { admin_notes });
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

export default AdminOrders;
