import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import type { AdminBlog } from "@/pages/AdminBlogs";

interface Props {
  blogs: AdminBlog[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onToggleAll: () => void;
}

const PAGE_SIZE = 6;

const AdminBlogTableView = ({
  blogs,
  selectedIds,
  onToggleSelect,
  onToggleAll,
}: Props) => {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(blogs.length / PAGE_SIZE);
  const paged = blogs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const allSelected = selectedIds.length === blogs.length && blogs.length > 0;

  return (
    <div className="bg-card rounded-xl border border-border shadow-soft overflow-hidden">
      {/* Table header */}
      <div className="grid grid-cols-[40px_56px_1fr_130px_110px_120px_60px] items-center gap-2 px-4 py-3 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider font-body bg-muted/30">
        <div className="flex justify-center">
          <Checkbox
            checked={allSelected}
            onCheckedChange={onToggleAll}
          />
        </div>
        <span />
        <span>Title</span>
        <span>Category</span>
        <span>Status</span>
        <span>Date</span>
        <span>Actions</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-border">
        {paged.map((blog) => (
          <Link
            to={`/blog/${blog.slug}`}
            key={blog.id}
            className="grid grid-cols-[40px_56px_1fr_130px_110px_120px_60px] items-center gap-2 px-4 py-3 hover:bg-muted/40 transition-colors cursor-pointer"
            onClick={(e) => {
              // prevent navigation if clicking checkbox
              if ((e.target as HTMLElement).closest('[role="checkbox"]')) {
                e.preventDefault();
              }
            }}
          >
            <div
              className="flex justify-center"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleSelect(blog.id);
              }}
            >
              <Checkbox checked={selectedIds.includes(blog.id)} />
            </div>

            <img
              src={blog.image}
              alt={blog.title}
              className="w-12 h-12 rounded-lg object-cover"
            />

            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {blog.title}
              </p>
              <p className="text-xs text-muted-foreground">{blog.date}</p>
            </div>

            <Badge
              variant="secondary"
              className="text-[11px] px-2.5 py-0.5 w-fit capitalize bg-secondary text-secondary-foreground"
            >
              {blog.category}
            </Badge>

            <Badge
              className={`text-[11px] px-2.5 py-0.5 w-fit ${
                blog.status === "Published"
                  ? "bg-accent text-accent-foreground"
                  : "bg-[hsl(40,60%,88%)] text-[hsl(40,60%,35%)]"
              }`}
            >
              {blog.status}
            </Badge>

            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {blog.date}
            </span>

            <div className="flex justify-center">
              <button
                className="p-1.5 rounded hover:bg-secondary transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-border">
          <span className="text-xs text-muted-foreground mr-2">
            Page {page} of {totalPages}
          </span>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-8 h-8 rounded text-xs font-medium transition-colors ${
                page === i + 1
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-3 h-8 rounded text-xs font-medium text-muted-foreground hover:bg-secondary disabled:opacity-40 transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminBlogTableView;
