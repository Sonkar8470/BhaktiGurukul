import { useState } from "react";
import { ImagePlus, Loader2, RefreshCw, X } from "lucide-react";
import { mediaAdminApi } from "@/api/index";
import type { ApiError } from "@/api/index";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";

const MAX_BYTES = 10 * 1024 * 1024;

interface ImageUploadFieldProps {
  /** Saved image link: `/uploads/...` or `https://...` */
  image: string | null;
  onImageChange: (url: string | null) => void;
  /** Lets the form stop saving while a picture is still uploading. */
  onUploadingChange?: (uploading: boolean) => void;
}

const ImageUploadField = ({ image, onImageChange, onUploadingChange }: ImageUploadFieldProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const upload = async (file: File | undefined) => {
    if (!file || isUploading) return;
    if (!file.type.startsWith("image/") || file.size > MAX_BYTES) {
      toast({
        title: "Choose another image",
        description: "Use a JPG, PNG, WebP or GIF up to 10 MB.",
        variant: "destructive",
      });
      return;
    }
    setIsUploading(true);
    onUploadingChange?.(true);
    try {
      const saved = await mediaAdminApi.upload(file);
      onImageChange(saved.public_url);
    } catch (error) {
      toast({
        title: "Image not uploaded",
        description: (error as ApiError).message,
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      onUploadingChange?.(false);
    }
  };

  const input = (
    <input
      type="file"
      accept="image/jpeg,image/png,image/webp,image/gif"
      className="sr-only"
      aria-label="Cover image"
      disabled={isUploading}
      onChange={(e) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        void upload(file);
      }}
    />
  );

  if (image) {
    return (
      <div className="space-y-2">
        <img
          src={resolveAssetUrl(image)}
          alt="Cover preview"
          className="w-full h-48 object-cover rounded-xl border border-border"
        />
        <div className="flex gap-2">
          <Button asChild variant="secondary" size="sm" className="font-body gap-1.5 cursor-pointer">
            <label>
              {input}
              {isUploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
              {isUploading ? "Uploading…" : "Replace"}
            </label>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isUploading}
            onClick={() => onImageChange(null)}
            className="font-body gap-1.5"
          >
            <X className="w-3.5 h-3.5" /> Remove
          </Button>
        </div>
      </div>
    );
  }

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        void upload(e.dataTransfer.files[0]);
      }}
      className={`flex flex-col items-center justify-center gap-2 h-36 rounded-xl border-2 border-dashed cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-ring ${
        isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30"
      }`}
    >
      {input}
      {isUploading ? (
        <Loader2 className="w-7 h-7 text-muted-foreground animate-spin" />
      ) : (
        <ImagePlus className="w-7 h-7 text-muted-foreground" />
      )}
      <span className="text-sm font-medium text-foreground font-body">
        {isUploading ? "Uploading…" : "Drop an image or browse"}
      </span>
      <span className="text-xs text-muted-foreground font-body">JPG, PNG, WebP or GIF up to 10 MB</span>
    </label>
  );
};

export default ImageUploadField;
