import { useState, useMemo } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Filter,
  ArrowUpDown,
  GraduationCap,
} from "lucide-react";

interface AdminCourse {
  id: string;
  title: string;
  category: string;
  duration: string;
  students: number;
  status: "Published" | "Draft";
  price: string;
}

const sampleCourses: AdminCourse[] = [
  { id: "1", title: "Mastering Pranayama", category: "Yoga", duration: "4 Weeks", students: 128, status: "Published", price: "Free" },
  { id: "2", title: "Bhagavad Gita for Modern Life", category: "Spirituality", duration: "8 Weeks", students: 342, status: "Published", price: "₹1,999" },
  { id: "3", title: "Yoga for Inner Peace", category: "Yoga", duration: "6 Weeks", students: 215, status: "Published", price: "₹999" },
  { id: "4", title: "Living the Yogic Lifestyle", category: "Lifestyle", duration: "5 Weeks", students: 89, status: "Draft", price: "₹1,499" },
  { id: "5", title: "Foundations of Meditation", category: "Meditation", duration: "4 Weeks", students: 176, status: "Published", price: "Free" },
  { id: "6", title: "Healthy Mind, Healthy Body", category: "Lifestyle", duration: "5 Weeks", students: 64, status: "Draft", price: "₹799" },
];

const AdminCourses = () => {
  const [courses] = useState<AdminCourse[]>(sampleCourses);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const categories = useMemo(
    () => Array.from(new Set(courses.map((c) => c.category))),
    [courses]
  );

  const filtered = useMemo(() => {
    let result = [...courses];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((c) => c.title.toLowerCase().includes(q));
    }
    if (categoryFilter !== "all") {
      result = result.filter((c) => c.category === categoryFilter);
    }
    if (statusFilter !== "all") {
      result = result.filter((c) => c.status === statusFilter);
    }
    return result;
  }, [courses, search, categoryFilter, statusFilter]);

  const toggleSelect = (id: string) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const toggleAll = () =>
    setSelectedIds((prev) =>
      prev.length === filtered.length ? [] : filtered.map((c) => c.id)
    );

  const totalStudents = courses.reduce((sum, c) => sum + c.students, 0);
  const publishedCount = courses.filter((c) => c.status === "Published").length;
  const draftCount = courses.filter((c) => c.status === "Draft").length;

  return (
    <AdminLayout>
      <main className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Course Management
          </h1>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-sm gap-2">
            <Plus className="w-4 h-4" /> New Course
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Courses", value: courses.length, icon: GraduationCap },
            { label: "Published", value: publishedCount, icon: ExternalLink },
            { label: "Drafts", value: draftCount, icon: Pencil },
            { label: "Total Students", value: totalStudents, icon: GraduationCap },
          ].map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-body text-xs text-muted-foreground">{stat.label}</p>
                <p className="font-heading text-xl font-bold text-foreground">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-sm font-body border border-border bg-background rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm font-body border border-border bg-background rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs font-body text-muted-foreground">{selectedIds.length} selected</span>
              <Button size="sm" variant="destructive" className="text-xs font-body gap-1">
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </Button>
            </div>
          )}
        </div>

        {/* Table */}
        {filtered.length > 0 ? (
          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_auto_auto_auto_auto_auto] gap-3 px-4 md:px-5 py-2.5 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider font-body items-center">
              <input
                type="checkbox"
                checked={selectedIds.length === filtered.length && filtered.length > 0}
                onChange={toggleAll}
                className="rounded border-border"
              />
              <span className="flex items-center gap-1">Title <ArrowUpDown className="w-3 h-3" /></span>
              <span className="text-right md:text-left">Actions</span>
              <span className="hidden md:block">Category</span>
              <span className="hidden md:block">Duration</span>
              <span className="hidden md:block">Students</span>
              <span className="hidden md:block">Status</span>
              <span className="hidden md:block">Actions</span>
            </div>
            <div className="divide-y divide-border">
              {filtered.map((course) => (
                <div
                  key={course.id}
                  className={`grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_auto_auto_auto_auto_auto] gap-3 items-start md:items-center px-4 md:px-5 py-3.5 hover:bg-secondary/30 transition-colors ${
                    selectedIds.includes(course.id) ? "bg-primary/5" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(course.id)}
                    onChange={() => toggleSelect(course.id)}
                    className="rounded border-border"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground break-words leading-6">{course.title}</p>
                    <p className="text-xs text-muted-foreground">{course.price}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 md:hidden">
                      <Badge variant="outline" className="text-[10px] font-body">
                        {course.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{course.duration}</span>
                      <span className="text-xs text-muted-foreground">{course.students}</span>
                      <Badge
                        className={`text-[10px] px-2 py-0.5 ${
                          course.status === "Published"
                            ? "bg-accent text-accent-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {course.status}
                      </Badge>
                    </div>
                  </div>
                  <Badge variant="outline" className="hidden md:inline-flex text-[10px] font-body whitespace-nowrap">
                    {course.category}
                  </Badge>
                  <span className="hidden md:block text-xs text-muted-foreground whitespace-nowrap">{course.duration}</span>
                  <span className="hidden md:block text-xs text-muted-foreground">{course.students}</span>
                  <Badge
                    className={`hidden md:inline-flex text-[10px] px-2 py-0.5 ${
                      course.status === "Published"
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {course.status}
                  </Badge>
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
        ) : (
          <div className="bg-card rounded-xl border border-border p-12 text-center">
            <GraduationCap className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <h3 className="font-heading text-lg font-semibold text-foreground mb-1">No courses found</h3>
            <p className="font-body text-sm text-muted-foreground">Try adjusting your filters or create a new course.</p>
          </div>
        )}
      </main>
    </AdminLayout>
  );
};

export default AdminCourses;
