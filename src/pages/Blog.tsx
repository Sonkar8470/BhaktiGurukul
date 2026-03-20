import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BlogHero from "@/components/blog/BlogHero";
import BlogFilters from "@/components/blog/BlogFilters";
import BlogGrid from "@/components/blog/BlogGrid";
import BlogPagination from "@/components/blog/BlogPagination";
import { useState } from "react";

const Blog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("latest");
  const [search, setSearch] = useState("");
  const totalPages = 5;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <BlogHero search={search} onSearchChange={setSearch} />
      <div className="container mx-auto px-4 lg:px-8">
        <BlogFilters
          category={category}
          onCategoryChange={setCategory}
          sortBy={sortBy}
          onSortByChange={setSortBy}
        />
        <BlogGrid category={category} search={search} />
        <BlogPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
      <SiteFooter />
    </div>
  );
};

export default Blog;
