import { useState, useMemo } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminBlogFilters from "@/components/admin/AdminBlogFilters";
import AdminBlogTableView from "@/components/admin/AdminBlogTableView";
import AdminBlogEmpty from "@/components/admin/AdminBlogEmpty";
import { allPosts } from "@/lib/blogData";

export interface AdminBlog {
  id: string;
  slug: string;
  image: string;
  title: string;
  category: string;
  status: "Published" | "Draft";
  date: string;
}

const mapPostsToAdminBlogs = (): AdminBlog[] => {
  const statuses: ("Published" | "Draft")[] = [
    "Published", "Draft", "Published", "Published", "Draft", "Published",
  ];
  return allPosts.map((p, i) => ({
    id: String(i + 1),
    slug: p.slug,
    image: p.image,
    title: p.title,
    category: p.category,
    status: statuses[i] ?? "Draft",
    date: p.date,
  }));
};

const AdminBlogs = () => {
  const [blogs] = useState<AdminBlog[]>(mapPostsToAdminBlogs);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("latest");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const categories = useMemo(
    () => Array.from(new Set(blogs.map((b) => b.category))),
    [blogs]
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
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const toggleAll = () =>
    setSelectedIds((prev) =>
      prev.length === filtered.length ? [] : filtered.map((b) => b.id)
    );

  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar />
      <div className="flex-1 ml-56">
        <AdminHeader />
        <main className="p-6 space-y-5">
          {/* Title row */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-heading font-bold text-foreground">
              Blog Management
            </h1>
          </div>

          {/* Filters */}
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

          {/* Table or empty */}
          {filtered.length > 0 ? (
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
      </div>
    </div>
  );
};

export default AdminBlogs;
