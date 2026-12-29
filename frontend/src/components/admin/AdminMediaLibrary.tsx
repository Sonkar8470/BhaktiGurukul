import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { mediaAdminApi } from "@/api/index";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import fallback from "@/assets/blog-meditation-sunset.jpg";

const AdminMediaLibrary = () => {
  const { data } = useQuery({
    queryKey: ["admin", "media", "snippet"],
    queryFn: () => mediaAdminApi.list({ page: 1, limit: 6, file_type: "image" }),
  });

  const items = data?.items.filter((m) => m.file_type === "image").slice(0, 6) ?? [];

  return (
    <div className="bg-card rounded-xl border border-border shadow-soft">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <h2 className="text-lg font-heading font-semibold text-foreground">Media Library</h2>
        <Link to="/admin/media" className="text-sm text-primary hover:underline font-body flex items-center gap-1">
          View All <span>›</span>
        </Link>
      </div>
      <div className="p-4 grid grid-cols-3 gap-2">
        {items.length === 0 ? (
          <p className="col-span-full text-xs text-muted-foreground font-body px-2 py-6 text-center">
            Upload images under Media Library.
          </p>
        ) : (
          items.map((m) => {
            const src = resolveAssetUrl(m.public_url) ?? fallback;
            return (
              <div key={m.id} className="aspect-square rounded-lg overflow-hidden cursor-pointer group">
                <img
                  src={src}
                  alt={m.alt_text || m.filename}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AdminMediaLibrary;
