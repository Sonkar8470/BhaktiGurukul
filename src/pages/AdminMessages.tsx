import { useState } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Mail } from "lucide-react";
import { contactAdminApi } from "@/api/index";
import type { ApiError, ContactSubmissionDto } from "@/api/index";
import AdminLayout from "@/components/admin/AdminLayout";
import AdminNotes from "@/components/admin/AdminNotes";
import AdminPager from "@/components/admin/AdminPager";
import ContactLinks from "@/components/admin/ContactLinks";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const LIMIT = 20;

const AdminMessages = () => {
  const qc = useQueryClient();
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [openId, setOpenId] = useState<string | null>(null);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["admin", "messages", unreadOnly, page],
    queryFn: () => contactAdminApi.list({ page, limit: LIMIT, unread_only: unreadOnly || undefined }),
    placeholderData: keepPreviousData,
  });

  const refreshCounts = () => qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });

  const show = (unread: boolean, nextPage: number) => {
    setUnreadOnly(unread);
    setPage(nextPage);
    setOpenId(null);
    // Messages read a moment ago should now leave the unread list.
    void qc.invalidateQueries({ queryKey: ["admin", "messages"] });
  };

  /** Changes only this message on screen, so an open one stays in the unread list. */
  const patch = async (id: string, body: { is_read?: boolean; admin_notes?: string | null }) => {
    const saved = await contactAdminApi.patch(id, body);
    qc.setQueryData<typeof data>(["admin", "messages", unreadOnly, page], (old) =>
      old && { ...old, items: old.items.map((m) => (m.id === id ? { ...m, ...saved } : m)) },
    );
    void refreshCounts();
  };

  const setRead = async (message: ContactSubmissionDto, is_read: boolean) => {
    try {
      await patch(message.id, { is_read });
    } catch (error) {
      toast({ title: "Message not updated", description: (error as ApiError).message, variant: "destructive" });
    }
  };

  const toggle = (message: ContactSubmissionDto) => {
    const opening = openId !== message.id;
    setOpenId(opening ? message.id : null);
    if (opening && !message.is_read) void setRead(message, true);
  };

  return (
    <AdminLayout>
      <main className="p-4 sm:p-6 space-y-5 max-w-5xl">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Messages</h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            Sent from the form on the Contact page. Opening a message marks it as read.
          </p>
        </div>

        <div className="flex gap-2" role="group" aria-label="Filter messages">
          <Button
            size="sm"
            variant={unreadOnly ? "outline" : "default"}
            aria-pressed={!unreadOnly}
            onClick={() => show(false, 1)}
          >
            All
          </Button>
          <Button
            size="sm"
            variant={unreadOnly ? "default" : "outline"}
            aria-pressed={unreadOnly}
            onClick={() => show(true, 1)}
          >
            Unread
          </Button>
        </div>

        {isPending ? (
          <p className="text-sm text-muted-foreground font-body py-12 text-center">Loading…</p>
        ) : isError ? (
          <div className="py-12 text-center space-y-3 font-body text-sm text-muted-foreground">
            <p>Could not load the messages.</p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        ) : data.items.length === 0 ? (
          <div className="bg-card rounded-xl border border-border p-12 text-center">
            <Mail className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <p className="font-body text-sm text-muted-foreground">
              {unreadOnly ? "No unread messages." : "No messages yet."}
            </p>
          </div>
        ) : (
          <>
            <ul className="bg-card rounded-xl border border-border divide-y divide-border overflow-hidden">
              {data.items.map((message) => {
                const isOpen = openId === message.id;
                return (
                  <li key={message.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggle(message)}
                      className="w-full text-left flex items-start gap-3 p-4 hover:bg-secondary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <span
                        className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${
                          message.is_read ? "bg-transparent" : "bg-destructive"
                        }`}
                      >
                        {!message.is_read && <span className="sr-only">Unread</span>}
                      </span>
                      <span className="min-w-0 flex-1 font-body">
                        <span
                          className={`block text-sm text-foreground break-words ${message.is_read ? "" : "font-semibold"}`}
                        >
                          {message.name} · {message.subject}
                        </span>
                        {!isOpen && (
                          <span className="block text-sm text-muted-foreground truncate">{message.message}</span>
                        )}
                        <span className="block text-xs text-muted-foreground mt-0.5">
                          {new Date(message.created_at).toLocaleString()}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 mt-1 shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-5 sm:pl-10 space-y-4">
                        <p className="font-body text-sm text-foreground whitespace-pre-wrap break-words">
                          {message.message}
                        </p>
                        <ContactLinks
                          email={message.email}
                          phone={message.phone}
                          subject={`Re: ${message.subject}`}
                        />
                        <AdminNotes
                          id={message.id}
                          notes={message.admin_notes}
                          onSave={(admin_notes) => patch(message.id, { admin_notes })}
                        />
                        {message.is_read && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setOpenId(null);
                              void setRead(message, false);
                            }}
                          >
                            Mark as unread
                          </Button>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <AdminPager
              page={page}
              limit={LIMIT}
              total={data.total}
              onPageChange={(next) => show(unreadOnly, next)}
            />
          </>
        )}
      </main>
    </AdminLayout>
  );
};

export default AdminMessages;
