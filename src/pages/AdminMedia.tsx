import { useState, useMemo } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Search,
  Upload,
  Trash2,
  Image as ImageIcon,
  FileText,
  Film,
  Music,
  Grid3X3,
  List,
  Filter,
  Download,
  Eye,
} from "lucide-react";
import blogMeditation from "@/assets/blog-meditation-sunset.jpg";
import blogMountain from "@/assets/blog-mountain-contemplation.jpg";
import blogStress from "@/assets/blog-stress-management.jpg";
import blogLotus from "@/assets/blog-karma-lotus.jpg";
import blogDharma from "@/assets/blog-dharma-path.jpg";
import blogGratitude from "@/assets/blog-gratitude-journal.jpg";
import featuredTeaching from "@/assets/featured-teaching.jpg";
import teachingsHero from "@/assets/teachings-hero-bg.jpg";

interface MediaItem {
  id: string;
  name: string;
  type: "image" | "video" | "document" | "audio";
  size: string;
  date: string;
  src?: string;
}

const sampleMedia: MediaItem[] = [
  { id: "1", name: "meditation-sunset.jpg", type: "image", size: "1.2 MB", date: "Apr 5, 2024", src: blogMeditation },
  { id: "2", name: "mountain-contemplation.jpg", type: "image", size: "980 KB", date: "Apr 3, 2024", src: blogMountain },
  { id: "3", name: "stress-management.jpg", type: "image", size: "1.5 MB", date: "Mar 28, 2024", src: blogStress },
  { id: "4", name: "karma-lotus.jpg", type: "image", size: "850 KB", date: "Mar 22, 2024", src: blogLotus },
  { id: "5", name: "dharma-path.jpg", type: "image", size: "1.1 MB", date: "Mar 15, 2024", src: blogDharma },
  { id: "6", name: "gratitude-journal.jpg", type: "image", size: "920 KB", date: "Mar 10, 2024", src: blogGratitude },
  { id: "7", name: "featured-teaching.jpg", type: "image", size: "2.3 MB", date: "Mar 5, 2024", src: featuredTeaching },
  { id: "8", name: "teachings-hero.jpg", type: "image", size: "3.1 MB", date: "Feb 28, 2024", src: teachingsHero },
  { id: "9", name: "bhagavad-gita-lecture.mp4", type: "video", size: "45 MB", date: "Feb 20, 2024" },
  { id: "10", name: "course-syllabus.pdf", type: "document", size: "320 KB", date: "Feb 15, 2024" },
  { id: "11", name: "morning-mantra.mp3", type: "audio", size: "8.5 MB", date: "Feb 10, 2024" },
  { id: "12", name: "meditation-guide.pdf", type: "document", size: "1.8 MB", date: "Feb 5, 2024" },
];

const typeIcons = {
  image: ImageIcon,
  video: Film,
  document: FileText,
  audio: Music,
};

const typeColors = {
  image: "bg-accent/10 text-accent",
  video: "bg-primary/10 text-primary",
  document: "bg-saffron/10 text-saffron",
  audio: "bg-sage/10 text-sage",
};

const AdminMedia = () => {
  const [media] = useState<MediaItem[]>(sampleMedia);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    let result = [...media];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((m) => m.name.toLowerCase().includes(q));
    }
    if (typeFilter !== "all") {
      result = result.filter((m) => m.type === typeFilter);
    }
    return result;
  }, [media, search, typeFilter]);

  const toggleSelect = (id: string) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const imageCount = media.filter((m) => m.type === "image").length;
  const videoCount = media.filter((m) => m.type === "video").length;
  const docCount = media.filter((m) => m.type === "document").length;

  return (
    <AdminLayout>
      <main className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Media Library
          </h1>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-sm gap-2">
            <Upload className="w-4 h-4" /> Upload Files
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Files", value: media.length, icon: Grid3X3 },
            { label: "Images", value: imageCount, icon: ImageIcon },
            { label: "Videos", value: videoCount, icon: Film },
            { label: "Documents", value: docCount, icon: FileText },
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

        {/* Upload Area */}
        <div className="bg-card rounded-xl border-2 border-dashed border-border p-8 text-center hover:border-primary/40 transition-colors cursor-pointer">
          <Upload className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
          <p className="font-body text-sm text-muted-foreground mb-1">
            Drag & drop files here, or <span className="text-primary font-medium">browse</span>
          </p>
          <p className="font-body text-xs text-muted-foreground/60">
            Supports: JPG, PNG, GIF, MP4, PDF, MP3 (Max 50MB)
          </p>
        </div>

        {/* Filters & View Toggle */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search files..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="text-sm font-body border border-border bg-background rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Types</option>
              <option value="image">Images</option>
              <option value="video">Videos</option>
              <option value="document">Documents</option>
              <option value="audio">Audio</option>
            </select>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-body text-muted-foreground">{selectedIds.length} selected</span>
              <Button size="sm" variant="destructive" className="text-xs font-body gap-1">
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </Button>
            </div>
          )}
        </div>

        {/* Grid View */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filtered.map((item) => {
              const TypeIcon = typeIcons[item.type];
              const isSelected = selectedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleSelect(item.id)}
                  className={`bg-card rounded-xl border overflow-hidden cursor-pointer group transition-all hover:shadow-md ${
                    isSelected ? "border-primary ring-2 ring-primary/20" : "border-border"
                  }`}
                >
                  <div className="aspect-square overflow-hidden bg-muted flex items-center justify-center">
                    {item.src ? (
                      <img src={item.src} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <TypeIcon className={`w-10 h-10 ${typeColors[item.type].split(" ")[1]}`} />
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="font-body text-xs text-foreground truncate font-medium">{item.name}</p>
                    <p className="font-body text-[10px] text-muted-foreground">{item.size}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* List View */
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-3 px-5 py-2.5 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider font-body items-center">
              <input
                type="checkbox"
                checked={selectedIds.length === filtered.length && filtered.length > 0}
                onChange={() => setSelectedIds(selectedIds.length === filtered.length ? [] : filtered.map(m => m.id))}
                className="rounded border-border"
              />
              <span>Name</span>
              <span>Type</span>
              <span>Size</span>
              <span>Date</span>
              <span>Actions</span>
            </div>
            <div className="divide-y divide-border">
              {filtered.map((item) => {
                const TypeIcon = typeIcons[item.type];
                return (
                  <div
                    key={item.id}
                    className={`grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-3 items-center px-5 py-3 hover:bg-secondary/30 transition-colors ${
                      selectedIds.includes(item.id) ? "bg-primary/5" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(item.id)}
                      onChange={() => toggleSelect(item.id)}
                      className="rounded border-border"
                    />
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${typeColors[item.type]}`}>
                        <TypeIcon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-foreground truncate">{item.name}</span>
                    </div>
                    <Badge variant="outline" className="text-[10px] font-body capitalize whitespace-nowrap">
                      {item.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{item.size}</span>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{item.date}</span>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-secondary transition-colors">
                        <Eye className="w-3.5 h-3.5 text-muted-foreground" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-secondary transition-colors">
                        <Download className="w-3.5 h-3.5 text-muted-foreground" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-destructive/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5 text-destructive" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="bg-card rounded-xl border border-border p-12 text-center">
            <ImageIcon className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <h3 className="font-heading text-lg font-semibold text-foreground mb-1">No files found</h3>
            <p className="font-body text-sm text-muted-foreground">Try adjusting your filters or upload new files.</p>
          </div>
        )}
      </main>
    </AdminLayout>
  );
};

export default AdminMedia;
