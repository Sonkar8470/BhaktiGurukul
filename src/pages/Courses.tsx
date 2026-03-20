import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CoursesHero from "@/components/courses/CoursesHero";
import CoursesFilters from "@/components/courses/CoursesFilters";
import CoursesFeatured from "@/components/courses/CoursesFeatured";
import CoursesGrid from "@/components/courses/CoursesGrid";
import CoursesCTA from "@/components/courses/CoursesCTA";
import BlogPagination from "@/components/blog/BlogPagination";

const Courses = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <CoursesHero />
      <div className="container mx-auto px-4 lg:px-8">
        <CoursesFilters active={activeCategory} onChange={setActiveCategory} />
        <CoursesFeatured />
        <CoursesGrid category={activeCategory} />
        <BlogPagination
          currentPage={currentPage}
          totalPages={2}
          onPageChange={setCurrentPage}
        />
      </div>
      <CoursesCTA />
      <SiteFooter />
    </div>
  );
};

export default Courses;
