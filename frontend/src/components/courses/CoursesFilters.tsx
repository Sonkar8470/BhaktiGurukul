import { ChevronDown } from "lucide-react";

const defaultCategories = ["meditation", "yoga", "spirituality", "lifestyle"];

interface CoursesFiltersProps {
  active: string;
  onChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  /** Merged with defaults for filter chips (lowercase values). */
  extraCategories?: string[];
}

const CoursesFilters = ({ active, onChange, sortBy, onSortByChange, extraCategories = [] }: CoursesFiltersProps) => {
  const merged = new Set([...defaultCategories, ...extraCategories]);
  const categories = [
    { value: "all", label: "All" },
    ...Array.from(merged)
      .sort()
      .map((v) => ({
        value: v,
        label: v.split(/[-_]/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
      })),
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-8 border-b border-border">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => onChange(cat.value)}
            className={`font-body text-sm px-5 min-h-11 rounded-[5px] border transition-all duration-150 active:scale-[0.96] ${
              active === cat.value
                ? "bg-primary text-primary-foreground border-primary shadow-soft"
                : "bg-card text-primary border-saffron hover:bg-secondary"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <select
          aria-label="Sort courses"
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value)}
          className="appearance-none font-body text-sm bg-card border border-border rounded-lg py-2.5 pl-4 pr-10 text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/40"
        >
          <option value="popular">Sort by: Popularity</option>
          <option value="newest">Sort by: Newest</option>
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={16} />
      </div>
    </div>
  );
};

export default CoursesFilters;
