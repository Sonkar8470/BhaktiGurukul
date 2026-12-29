import { useState, useMemo, useRef } from "react";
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
  Eye,
} from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { mediaAdminApi } from "@/api/index";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import { toast } from "@/hooks/use-toast";

function fmtBytes(raw: string) {
  const n = Number(raw);
  if (!Number.isFinite(n)) return raw;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

const typeIcons = {
  image: ImageIcon,
  video: Film,
  document: FileText,
  audio: Music,
};

const AdminMedia = () => {
  const qc = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const { data } = useQuery({
    queryKey: ["admin", "media"],
    queryFn: () => mediaAdminApi.list({ page: 1, limit: 200 }),
  });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const mediaItems = data?.items ?? [];

  const uploadMut = useMutation({
    mutationFn: (file: File) => mediaAdminApi.upload(file),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["admin", "media"] });
      toast({ title: "Uploaded" });
    },
    onError: () =>
      toast({ title: "Upload failed", variant: "destructive" }),
  });

  const deleteMut = useMutation({
    mutationFn: (id: string) => mediaAdminApi.remove(id),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["admin", "media"] });
      toast({ title: "Removed" });
    },
  });

  const filtered = useMemo(() => {
    let list = [...mediaItems];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((m) => m.filename.toLowerCase().includes(q));
    }
    if (typeFilter !== "all") {
      list = list.filter((m) => m.file_type === typeFilter);
    }
    return list;
  }, [mediaItems, search, typeFilter]);

  const toggleSelect = (id: string) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const stats = [
    mediaItems.length,
    mediaItems.filter((m) => m.file_type === "image").length,
    mediaItems.filter((m) => m.file_type === "video").length,
    mediaItems.filter((m) => m.file_type === "document").length,
  ];

  return (
    <AdminLayout>
      <main className="p-6 space-y-5">
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
          onChange={(e) => {
            // Take the file first: clearing the input also empties its file list.
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) uploadMut.mutate(file);
          }}
        />

        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold text-foreground">
            Media Library
          </h1>
          <Button type="button" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2" onClick={() => inputRef.current?.click()} disabled={uploadMut.isPending}>
            <Upload className="w-4 h-4" /> Upload
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Files", value: stats[0], icon: Grid3X3 },
            { label: "Images", value: stats[1], icon: ImageIcon },
            { label: "Videos", value: stats[2], icon: Film },
            { label: "Docs", value: stats[3], icon: FileText },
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

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search files..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-sm"
            />
          </div>
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="text-sm border border-border rounded-lg px-3 py-2 bg-background"
          >
            <option value="all">All Types</option>
            <option value="image">Images</option>
            <option value="video">Videos</option>
            <option value="document">Documents</option>
            <option value="audio">Audio</option>
          </select>
          <div className="flex items-center gap-1 ml-auto">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filtered.map((item) => {
              const thumb = resolveAssetUrl(item.public_url);
              const isSelected = selectedIds.includes(item.id);
              return (
                <div key={item.id} className="bg-card rounded-xl border overflow-hidden">
                  <div
                    className={`aspect-square overflow-hidden bg-muted flex items-center justify-center cursor-pointer ${isSelected ? "ring-2 ring-primary" : ""}`}
                    onClick={() => toggleSelect(item.id)}
                  >
                    {item.file_type === "image" && thumb ? (
                      <img src={thumb} alt={item.alt_text ?? item.filename} className="w-full h-full object-cover" />
                    ) : (
                      (() => {
                        const IconEl = typeIcons[item.file_type as keyof typeof typeIcons] ?? FileText;
                        return <IconEl className="w-10 h-10 text-muted-foreground" />;
                      })()
                    )}
                  </div>
                  <div className="p-2 flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] shrink-0">{item.file_type}</Badge>
                    {thumb ? (
                      <a href={thumb} target="_blank" rel="noreferrer">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                      </a>
                    ) : null}
                    <button type="button" className="ml-auto" onClick={() => deleteMut.mutate(item.id)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-card border rounded-xl divide-y divide-border overflow-hidden">
            {filtered.map((item) => {
              const TypeIcon =
                item.file_type === "image"
                  ? ImageIcon
                  : item.file_type === "video"
                    ? Film
                    : item.file_type === "audio"
                      ? Music
                      : FileText;
              return (
                <div key={item.id} className="flex items-center gap-3 px-5 py-3 text-sm hover:bg-muted/30">
                  <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => toggleSelect(item.id)} />
                  <TypeIcon className="w-4 h-4 text-muted-foreground" />
                  <span className="flex-1 truncate font-medium">{item.filename}</span>
                  <Badge variant="outline" className="text-[10px] capitalize">{item.file_type}</Badge>
                  <span className="text-xs text-muted-foreground">{fmtBytes(item.size_bytes)}</span>
                  <span className="text-xs text-muted-foreground">{new Date(item.created_at).toLocaleDateString()}</span>
                  <button type="button" onClick={() => deleteMut.mutate(item.id)} className="p-1 hover:bg-destructive/10 rounded">
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {!filtered.length && (
          <p className="text-center py-16 text-muted-foreground font-body text-sm">No matching files.</p>
        )}
      </main>
    </AdminLayout>
  );
};

export default AdminMedia;
