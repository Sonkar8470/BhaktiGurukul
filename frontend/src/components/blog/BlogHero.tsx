import { Search } from "lucide-react";
import heroBg from "@/assets/blog-gratitude-journal.jpg";
import PageHero from "@/components/site/PageHero";

interface BlogHeroProps {
  search: string;
  onSearchChange: (value: string) => void;
}

const BlogHero = ({ search, onSearchChange }: BlogHeroProps) => (
  <PageHero title="Our Blog" tagline="Insights, ideas and inspiration for your journey" image={heroBg}>
    <div className="relative w-full max-w-md">
      <input
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search blog posts"
        placeholder="Search blog posts…"
        className="h-12 w-full rounded-[10px] border border-saffron bg-card pl-4 pr-12 font-body text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
      />
      <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gold" size={18} aria-hidden="true" />
    </div>
  </PageHero>
);

export default BlogHero;
