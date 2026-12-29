import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import AdminLayout from "@/components/admin/AdminLayout";
import AdminBlogFilters from "@/components/admin/AdminBlogFilters";
import AdminBlogTableView from "@/components/admin/AdminBlogTableView";
import AdminBlogEmpty from "@/components/admin/AdminBlogEmpty";
import { blogsAdminApi } from "@/api/index";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import blogFallback from "@/assets/blog-meditation-sunset.jpg";

export interface AdminBlog {
  id: string;
  slug: string;
  image: string;
  title: string;
  category: string;
  status: "Published" | "Draft" | "Archived";
  date: string;
}

const AdminBlogs = () => {
  const { data, isPending, refetch } = useQuery({
    queryKey: ["admin", "blogs"],
    queryFn: () => blogsAdminApi.list({ page: 1, limit: 200 }),
  });

  const blogs: AdminBlog[] = useMemo(() => {
    const items = data?.items ?? [];
    return items.map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      category: post.category,
      image: resolveAssetUrl(post.cover_image_url) ?? blogFallback,
      status:
        post.status === "published"
          ? "Published"
          : post.status === "archived"
            ? "Archived"
            : "Draft",
      date: new Date(post.updated_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    }));
  }, [data]);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("latest");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const categories = useMemo(
    () => Array.from(new Set(blogs.map((b) => b.category))),
    [blogs],
  );

  const filtered = useMemo(() => {
    let result = [...blogs];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((b) => b.title.toLowerCase().includes(q));
    }
    if (categoryFilter !== "all") {
      result = result.filter((b) => b.category === categoryFilter);
    }
    if (statusFilter !== "all") {
      result = result.filter((b) => b.status === statusFilter);
    }
    if (sortOrder === "oldest") result.reverse();
    return result;
  }, [blogs, search, categoryFilter, statusFilter, sortOrder]);

  const toggleSelect = (id: string) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const toggleAll = () =>
    setSelectedIds((prev) =>
      prev.length === filtered.length ? [] : filtered.map((b) => b.id),
    );

  return (
    <AdminLayout>
      <main className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Blog Management
          </h1>
          <button
            type="button"
            className="text-xs text-muted-foreground font-body underline"
            onClick={() => refetch()}
          >
            Refresh
          </button>
        </div>
        <AdminBlogFilters
          search={search}
          onSearchChange={setSearch}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          categories={categories}
          selectedCount={selectedIds.length}
        />
        {isPending ? (
          <p className="text-sm text-muted-foreground py-16 text-center font-body">
            Loading…
          </p>
        ) : filtered.length > 0 ? (
          <AdminBlogTableView
            blogs={filtered}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            onToggleAll={toggleAll}
          />
        ) : (
          <AdminBlogEmpty />
        )}
      </main>
    </AdminLayout>
  );
};

export default AdminBlogs;
