import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogsAdminApi } from "@/api/index";
import { useQuery } from "@tanstack/react-query";

const AdminBlogsTable = () => {
  const { data, isPending } = useQuery({
    queryKey: ["admin", "blogs", "recent"],
    queryFn: () => blogsAdminApi.list({ page: 1, limit: 8 }),
  });

  const blogs =
    data?.items.map((b) => ({
      title: b.title,
      slug: b.slug,
      id: b.id,
      status:
        b.status === "published" ? ("Published" as const) : ("Draft" as const),
      date: new Date(b.updated_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    })) ?? [];

  return (
    <div className="bg-card rounded-xl border border-border shadow-soft">
      <div className="flex items-center justify-between gap-3 px-4 md:px-5 py-4 border-b border-border">
        <h2 className="text-lg font-heading font-semibold text-foreground">Recent Blogs</h2>
        <Button size="sm" className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-body" asChild>
          <Link to="/admin/blogs/new">+ New Blog Post</Link>
        </Button>
      </div>

      <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto] gap-3 px-5 py-2.5 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider font-body">
        <span>Title</span>
        <span>Status</span>
        <span>Date</span>
        <span>Actions</span>
      </div>

      <div className="divide-y divide-border">
        {isPending && (
          <div className="px-5 py-8 text-sm text-muted-foreground text-center font-body">
            Loading…
          </div>
        )}
        {!isPending && blogs.map((blog) => (
          <div
            key={blog.id}
            className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto_auto] gap-3 items-start md:items-center px-4 md:px-5 py-3.5"
          >
            <Link to={`/admin/blogs/${blog.id}/edit`} className="min-w-0">
              <span className="text-sm font-medium text-foreground break-words leading-6 hover:text-primary">
                {blog.title}
              </span>
              <div className="mt-1 flex items-center gap-2 md:hidden">
                <Badge
                  className={`text-[10px] px-2 py-0.5 ${
                    blog.status === "Published"
                      ? "bg-accent text-accent-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {blog.status}
                </Badge>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{blog.date}</span>
              </div>
            </Link>
            <Badge
              className={`hidden md:inline-flex text-[10px] px-2 py-0.5 ${
                blog.status === "Published"
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {blog.status}
            </Badge>
            <span className="hidden md:block text-xs text-muted-foreground whitespace-nowrap">{blog.date}</span>
            <div className="flex items-center justify-end gap-1">
              <Link
                to={`/blog/${blog.slug}`}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded hover:bg-secondary transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
              </Link>
              <Link
                to={`/admin/blogs/${blog.id}/edit`}
                className="p-1.5 rounded hover:bg-secondary transition-colors"
              >
                <Pencil className="w-3.5 h-3.5 text-muted-foreground" />
              </Link>
              <button type="button" className="p-1.5 rounded hover:bg-destructive/10 transition-colors opacity-50" aria-label="delete">
                <Trash2 className="w-3.5 h-3.5 text-destructive" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminBlogsTable;
