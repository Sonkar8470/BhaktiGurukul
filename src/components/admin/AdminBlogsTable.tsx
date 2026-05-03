import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const blogs = [
  { title: "The Power of Meditation: Tips for Beginners", status: "Published", date: "April 5, 2023" },
  { title: "Understanding Your True Self", status: "Published", date: "March 22, 2023" },
  { title: "How to Manage Stress Effectively", status: "Unpublished", date: "March 10, 2023" },
];

const AdminBlogsTable = () => {
  return (
    <div className="bg-card rounded-xl border border-border shadow-soft">
      <div className="flex items-center justify-between gap-3 px-4 md:px-5 py-4 border-b border-border">
        <h2 className="text-lg font-heading font-semibold text-foreground">Recent Blogs</h2>
        <Button size="sm" className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-body">
          + New Blog Post
        </Button>
      </div>

      {/* Table Header */}
      <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto] gap-3 px-5 py-2.5 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider font-body">
        <span>Title</span>
        <span>Status</span>
        <span>Date</span>
        <span>Actions</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-border">
        {blogs.map((blog, i) => (
          <div key={i} className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto_auto] gap-3 items-start md:items-center px-4 md:px-5 py-3.5">
            <div className="min-w-0">
              <span className="text-sm font-medium text-foreground break-words leading-6">{blog.title}</span>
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
            </div>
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
              <button className="p-1.5 rounded hover:bg-secondary transition-colors">
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
              <button className="p-1.5 rounded hover:bg-secondary transition-colors">
                <Pencil className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
              <button className="p-1.5 rounded hover:bg-destructive/10 transition-colors">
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
