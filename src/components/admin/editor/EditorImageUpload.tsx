import { useState, useCallback } from "react";
import { ImagePlus, X, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EditorImageUploadProps {
  image: string | null;
  onImageChange: (img: string | null) => void;
}

const EditorImageUpload = ({ image, onImageChange }: EditorImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => onImageChange(e.target?.result as string);
    reader.readAsDataURL(file);
  }, [onImageChange]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) handleFile(file);
  }, [handleFile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  if (image) {
    return (
      <div className="relative rounded-xl overflow-hidden border border-border group">
        <img src={image} alt="Featured" className="w-full h-64 object-cover" />
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <label className="cursor-pointer">
            <input type="file" accept="image/*" className="hidden" onChange={handleInputChange} />
            <span className="inline-flex items-center gap-1.5 bg-card text-foreground text-sm font-body px-3 py-1.5 rounded-lg hover:bg-secondary transition-colors">
              <RefreshCw className="w-3.5 h-3.5" />
              Replace
            </span>
          </label>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onImageChange(null)}
            className="font-body gap-1"
          >
            <X className="w-3.5 h-3.5" />
            Remove
          </Button>
        </div>
      </div>
    );
  }

  return (
    <label
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`flex flex-col items-center justify-center gap-3 h-48 rounded-xl border-2 border-dashed cursor-pointer transition-colors ${
        isDragging
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary/50 hover:bg-muted/30"
      }`}
    >
      <input type="file" accept="image/*" className="hidden" onChange={handleInputChange} />
      <ImagePlus className="w-8 h-8 text-muted-foreground" />
      <div className="text-center">
        <p className="text-sm font-medium text-foreground font-body">
          Drop an image or <span className="text-primary">browse</span>
        </p>
        <p className="text-xs text-muted-foreground font-body mt-1">PNG, JPG up to 10MB</p>
      </div>
    </label>
  );
};

export default EditorImageUpload;
