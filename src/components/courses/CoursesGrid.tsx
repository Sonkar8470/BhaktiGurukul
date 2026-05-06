import { useState } from "react";
import { motion } from "framer-motion";
import EnrollDialog from "./EnrollDialog";
import type { CourseDto } from "@/api/types/models";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import courseFallback from "@/assets/course-pranayama.jpg";

interface CoursesGridProps {
  courses: CourseDto[];
}

const CoursesGrid = ({ courses }: CoursesGridProps) => {
  const [enroll, setEnroll] = useState<{ title: string; duration?: string; slug?: string } | null>(null);

  const filtered = courses;

  if (filtered.length === 0) return null;

  return (
    <>
      <EnrollDialog
        open={!!enroll}
        onOpenChange={(v) => !v && setEnroll(null)}
        courseTitle={enroll?.title ?? ""}
        courseDuration={enroll?.duration}
        courseSlug={enroll?.slug}
      />
      <section className="py-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((course, i) => {
            const img = resolveAssetUrl(course.cover_image_url) ?? courseFallback;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-[box-shadow] duration-300 group"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={img}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-heading text-base font-bold text-foreground leading-snug mb-0.5">{course.title}</h4>
                  <span className="font-body text-xs text-muted-foreground">{course.duration}</span>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mt-2 mb-4 line-clamp-2">
                    {course.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setEnroll({ title: course.title, duration: course.duration, slug: course.slug })}
                    className="bg-accent text-accent-foreground font-body text-sm font-semibold px-5 py-2 rounded-lg hover:bg-accent/85 active:scale-[0.97] transition-all duration-150"
                  >
                    Enroll Now
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default CoursesGrid;
