import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface EditorSidebarProps {
  status: "draft" | "published";
  onStatusChange: (s: "draft" | "published") => void;
  publishDate: Date | undefined;
  onPublishDateChange: (d: Date | undefined) => void;
  category: string;
  onCategoryChange: (c: string) => void;
  tags: string[];
  onTagsChange: (t: string[]) => void;
  metaTitle: string;
  onMetaTitleChange: (v: string) => void;
  metaDescription: string;
  onMetaDescriptionChange: (v: string) => void;
  author: string;
  onAuthorChange: (a: string) => void;
}

const categories = ["meditation", "spirituality", "wellness", "philosophy", "yoga", "mindfulness"];
const authors = ["Vrajesh Das", "Guest Author"];

const EditorSidebar = ({
  status, onStatusChange,
  publishDate, onPublishDateChange,
  category, onCategoryChange,
  tags, onTagsChange,
  metaTitle, onMetaTitleChange,
  metaDescription, onMetaDescriptionChange,
  author, onAuthorChange,
}: EditorSidebarProps) => {
  const [tagInput, setTagInput] = useState("");

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag)) {
      onTagsChange([...tags, tag]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    onTagsChange(tags.filter((t) => t !== tag));
  };

  return (
    <aside className="w-full space-y-6">
      {/* Publish Settings */}
      <div className="bg-card rounded-xl border border-border p-5 space-y-4">
        <h3 className="font-heading text-lg font-semibold text-foreground">Publish Settings</h3>

        <div className="flex items-center justify-between">
          <Label className="font-body text-sm text-foreground">Status</Label>
          <div className="flex items-center gap-2">
            <span className="text-xs font-body text-muted-foreground">
              {status === "published" ? "Published" : "Draft"}
            </span>
            <Switch
              checked={status === "published"}
              onCheckedChange={(c) => onStatusChange(c ? "published" : "draft")}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="font-body text-sm text-foreground">Publish Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-body text-sm",
                  !publishDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {publishDate ? format(publishDate, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={publishDate}
                onSelect={onPublishDateChange}
                initialFocus
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Category */}
      <div className="bg-card rounded-xl border border-border p-5 space-y-3">
        <h3 className="font-heading text-lg font-semibold text-foreground">Category</h3>
        <Select value={category} onValueChange={onCategoryChange}>
          <SelectTrigger className="font-body text-sm">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((c) => (
              <SelectItem key={c} value={c} className="font-body capitalize">
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Tags */}
      <div className="bg-card rounded-xl border border-border p-5 space-y-3">
        <h3 className="font-heading text-lg font-semibold text-foreground">Tags</h3>
        <div className="flex gap-2">
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }}
            placeholder="Add tag…"
            className="font-body text-sm flex-1"
          />
          <Button variant="outline" size="sm" onClick={addTag} className="font-body">
            Add
          </Button>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-body text-xs gap-1 capitalize">
                {tag}
                <button onClick={() => removeTag(tag)} className="hover:text-destructive transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* SEO */}
      <div className="bg-card rounded-xl border border-border p-5 space-y-3">
        <h3 className="font-heading text-lg font-semibold text-foreground">SEO Settings</h3>
        <div className="space-y-1.5">
          <Label className="font-body text-sm text-foreground">Meta Title</Label>
          <Input
            value={metaTitle}
            onChange={(e) => onMetaTitleChange(e.target.value)}
            placeholder="SEO title…"
            className="font-body text-sm"
          />
          <p className="text-xs text-muted-foreground font-body">{metaTitle.length}/60</p>
        </div>
        <div className="space-y-1.5">
          <Label className="font-body text-sm text-foreground">Meta Description</Label>
          <Textarea
            value={metaDescription}
            onChange={(e) => onMetaDescriptionChange(e.target.value)}
            placeholder="SEO description…"
            rows={3}
            className="font-body text-sm resize-none"
          />
          <p className="text-xs text-muted-foreground font-body">{metaDescription.length}/160</p>
        </div>
      </div>

      {/* Author */}
      <div className="bg-card rounded-xl border border-border p-5 space-y-3">
        <h3 className="font-heading text-lg font-semibold text-foreground">Author</h3>
        <Select value={author} onValueChange={onAuthorChange}>
          <SelectTrigger className="font-body text-sm">
            <SelectValue placeholder="Select author" />
          </SelectTrigger>
          <SelectContent>
            {authors.map((a) => (
              <SelectItem key={a} value={a} className="font-body">
                {a}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </aside>
  );
};

export default EditorSidebar;
