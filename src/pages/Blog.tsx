import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BlogHero from "@/components/blog/BlogHero";
import BlogFilters from "@/components/blog/BlogFilters";
import BlogGrid from "@/components/blog/BlogGrid";
import BlogPagination from "@/components/blog/BlogPagination";
import { blogsPublicApi } from "@/api/index";
import type { BlogPostDto } from "@/api/types/models";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";

const PAGE_SIZE = 9;

const Blog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("latest");
  const [search, setSearch] = useState("");

  const { data, isPending, isError } = useQuery({
    queryKey: ["blogs", "public", "list"],
    queryFn: () => blogsPublicApi.list({ page: 1, limit: 120 }),
  });

  const posts: BlogPostDto[] = data?.items ?? [];

  const categoryOptions = useMemo(
    () => Array.from(new Set(posts.map((p) => p.category).filter(Boolean))),
    [posts],
  );

  const filtered = useMemo(() => {
    let list = posts.filter((post) => {
      const matchCategory = category === "all" || post.category === category;
      const excerpt = post.excerpt ?? "";
      const matchSearch =
        !search ||
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });

    if (sortBy === "oldest") {
      list = [...list].sort((a, b) => {
        const da = new Date(a.published_at ?? a.created_at).getTime();
        const db = new Date(b.published_at ?? b.created_at).getTime();
        return da - db;
      });
    } else if (sortBy === "popular") {
      list = [...list].sort((a, b) => (b.view_count ?? 0) - (a.view_count ?? 0));
    } else {
      list = [...list].sort((a, b) => {
        const da = new Date(a.published_at ?? a.created_at).getTime();
        const db = new Date(b.published_at ?? b.created_at).getTime();
        return db - da;
      });
    }
    return list;
  }, [posts, category, search, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [category, search, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const paged = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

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
          dynamicCategories={categoryOptions}
        />
        {isError && (
          <p className="py-12 text-center font-body text-muted-foreground text-sm">
            Could not load articles. Ensure the backend is running and reachable.
          </p>
        )}
        {isPending ? (
          <p className="py-24 text-center font-body text-muted-foreground text-sm">
            Loading posts…
          </p>
        ) : (
          <BlogGrid posts={paged} />
        )}
        {!isPending && !isError && (
          <BlogPagination
            currentPage={Math.min(currentPage, totalPages)}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
      <SiteFooter />
    </div>
  );
};

export default Blog;
