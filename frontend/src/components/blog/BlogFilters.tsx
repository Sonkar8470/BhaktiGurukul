import { ChevronDown } from "lucide-react";

interface BlogFiltersProps {
  category: string;
  onCategoryChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  /** If provided, category options are merged with “All” (from API). */
  dynamicCategories?: string[];
}

const fallbackCategories = ["meditation", "spirituality", "wellness", "philosophy", "yoga"];

const sortOptions = [
  { value: "latest", label: "Sort by: Latest" },
  { value: "oldest", label: "Sort by: Oldest" },
  { value: "popular", label: "Sort by: Popular" },
];

const BlogFilters = ({
  category,
  onCategoryChange,
  sortBy,
  onSortByChange,
  dynamicCategories,
}: BlogFiltersProps) => {
  const merged = new Set([...(dynamicCategories ?? []), ...fallbackCategories]);
  const categories = [
    { value: "all", label: "All Categories" },
    ...Array.from(merged)
      .sort()
      .map((c) => ({ value: c, label: c.charAt(0).toUpperCase() + c.slice(1) })),
  ];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 py-8 border-b border-border">
      <div className="relative">
        <select
          aria-label="Category"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="appearance-none font-body text-sm bg-card border border-saffron rounded-[5px] py-2.5 pl-4 pr-10 text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/40"
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={16} />
      </div>

      <div className="relative">
        <select
          aria-label="Sort posts"
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value)}
          className="appearance-none font-body text-sm bg-card border border-saffron rounded-[5px] py-2.5 pl-4 pr-10 text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/40"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={16} />
      </div>
    </div>
  );
};

export default BlogFilters;
