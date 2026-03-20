import { motion } from "framer-motion";
import { Search } from "lucide-react";
import heroIllustration from "@/assets/blog-hero-illustration.png";

interface BlogHeroProps {
  search: string;
  onSearchChange: (value: string) => void;
}

const BlogHero = ({ search, onSearchChange }: BlogHeroProps) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-saffron/15 to-background pt-8 pb-14">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: Text + Search */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 max-w-xl"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-3 leading-[1.1]">
              Blog
            </h1>
            <p className="font-body text-base text-muted-foreground mb-8">
              Insights, Ideas, and Inspiration for Your Journey
            </p>
            <div className="relative max-w-md">
              <input
                type="text"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search blog posts…"
                className="w-full font-body text-sm bg-card border border-border rounded-xl py-3 pl-4 pr-12 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow shadow-soft"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/50" size={18} />
            </div>
          </motion.div>

          {/* Right: Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0 hidden md:block"
          >
            <img
              src={heroIllustration}
              alt="Person reading and learning"
              className="w-64 lg:w-80 h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
