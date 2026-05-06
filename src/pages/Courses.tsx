import { useState, useMemo } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CoursesHero from "@/components/courses/CoursesHero";
import CoursesFilters from "@/components/courses/CoursesFilters";
import CoursesFeatured from "@/components/courses/CoursesFeatured";
import CoursesGrid from "@/components/courses/CoursesGrid";
import CoursesCTA from "@/components/courses/CoursesCTA";
import BlogPagination from "@/components/blog/BlogPagination";
import { coursesPublicApi } from "@/api/index";
import { useQuery } from "@tanstack/react-query";

const PAGE_SIZE = 8;

const Courses = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState("all");

  const { data, isPending, isError } = useQuery({
    queryKey: ["courses", "public"],
    queryFn: () => coursesPublicApi.list({ page: 1, limit: 120 }),
  });

  const courses = data?.items ?? [];

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(courses.map((c) => c.category.toLowerCase())))],
    [courses],
  );

  const filtered = useMemo(() => {
    if (activeCategory === "all") return courses;
    return courses.filter((c) => c.category.toLowerCase() === activeCategory);
  }, [courses, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <CoursesHero />
      <div className="container mx-auto px-4 lg:px-8">
        {isError && (
          <p className="py-10 text-center text-sm text-muted-foreground font-body">
            Unable to load courses. Is the API running?
          </p>
        )}
        {isPending ? (
          <p className="py-16 text-center text-muted-foreground font-body text-sm">Loading courses…</p>
        ) : (
          <>
            <CoursesFilters
              active={activeCategory}
              onChange={(v) => {
                setActiveCategory(v);
                setCurrentPage(1);
              }}
              extraCategories={categories.filter((c) => c !== "all")}
            />
            <CoursesFeatured courses={courses} />
            <CoursesGrid courses={paged} />
            <BlogPagination
              currentPage={Math.min(currentPage, totalPages)}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>
      <CoursesCTA />
      <SiteFooter />
    </div>
  );
};

export default Courses;
