import { useNavigate } from "react-router-dom";
import { Search, Upload, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  categoryFilter: string;
  onCategoryChange: (v: string) => void;
  statusFilter: string;
  onStatusChange: (v: string) => void;
  sortOrder: string;
  onSortChange: (v: string) => void;
  categories: string[];
  selectedCount: number;
}

const AdminBlogFilters = ({
  search,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  sortOrder,
  onSortChange,
  categories,
  selectedCount,
}: Props) => {
  const navigate = useNavigate();
  return (
    <div className="space-y-3">
      {/* Row 1: filters + search + new blog */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={categoryFilter} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-40 bg-card border-border text-sm">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c} className="capitalize">
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={statusFilter} onValueChange={onStatusChange}>
          <SelectTrigger className="w-36 bg-card border-border text-sm">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Published">Published</SelectItem>
            <SelectItem value="Draft">Draft</SelectItem>
          </SelectContent>
        </Select>

        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Sort by: Latest"
            className="pl-9 bg-card border-border text-sm"
          />
        </div>

        <Select value={sortOrder} onValueChange={onSortChange}>
          <SelectTrigger className="w-32 bg-card border-border text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="latest">Latest</SelectItem>
            <SelectItem value="oldest">Oldest</SelectItem>
          </SelectContent>
        </Select>

        <Button onClick={() => navigate("/admin/blogs/new")} className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-body gap-1">
          + New Blog
        </Button>
      </div>

      {/* Row 2: bulk actions */}
      <div className="flex items-center gap-3">
        <Select defaultValue="bulk">
          <SelectTrigger className="w-40 bg-card border-border text-sm">
            <SelectValue placeholder="Bulk Actions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bulk" disabled>Bulk Actions</SelectItem>
            <SelectItem value="publish">Publish Selected</SelectItem>
            <SelectItem value="draft">Unpublish Selected</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm" className="gap-1.5 text-sm border-border">
          <Trash2 className="w-3.5 h-3.5" />
          Delete
        </Button>

        <Button size="sm" className="gap-1.5 text-sm bg-primary text-primary-foreground hover:bg-primary/90">
          <Upload className="w-3.5 h-3.5" />
          Publish
        </Button>

        {selectedCount > 0 && (
          <span className="text-xs text-muted-foreground ml-2">
            {selectedCount} selected
          </span>
        )}
      </div>
    </div>
  );
};

export default AdminBlogFilters;
