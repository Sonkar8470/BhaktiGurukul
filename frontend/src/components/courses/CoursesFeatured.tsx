import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Quote } from "lucide-react";
import EnrollDialog from "./EnrollDialog";
import type { CourseDto } from "@/api/types/models";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import courseFallback from "@/assets/course-bhagavad-gita.jpg";
import { formatInr } from "@/lib/formatInr";

interface Props {
  courses: CourseDto[];
}

const CoursesFeatured = ({ courses }: Props) => {
  const [enroll, setEnroll] = useState<{ title: string; duration?: string; slug?: string } | null>(null);

  if (courses.length === 0) return null;

  const featured = courses.find((c) => c.is_featured) ?? courses[0];
  const rest = courses.filter((c) => c.id !== featured.id).slice(0, 2);
  const heroImg = resolveAssetUrl(featured.cover_image_url) ?? courseFallback;

  return (
    <>
      <EnrollDialog
        open={!!enroll}
        onOpenChange={(v) => !v && setEnroll(null)}
        courseTitle={enroll?.title ?? ""}
        courseDuration={enroll?.duration}
        courseSlug={enroll?.slug}
      />
      <section className="py-10">
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-[10px] overflow-hidden shadow-card hover:shadow-elevated transition-[box-shadow] duration-300 group"
          >
            <div className="flex flex-col sm:flex-row h-full">
              <div className="sm:w-2/5 h-52 sm:h-auto overflow-hidden">
                <img
                  src={heroImg}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="sm:w-3/5 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-medium text-gold leading-snug mb-2">
                    {featured.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-4">
                    {featured.description}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setEnroll({ title: featured.title, duration: featured.duration, slug: featured.slug })
                    }
                    className="bg-gradient-gold text-primary-foreground font-body text-[15px] font-medium px-6 min-h-11 rounded-full hover:opacity-90 active:scale-[0.97] transition-all duration-150 mb-4"
                  >
                    Enroll Now — {formatInr(featured.price_inr)}
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-body text-xs text-muted-foreground">
                    <Calendar size={14} />
                    <span>{featured.duration}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Quote size={14} className="text-primary/60 mt-0.5 flex-shrink-0" />
                    <p className="font-body text-xs italic text-muted-foreground leading-relaxed">
                      Deepen your practice with structured guidance and community support.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            {rest.map((course, i) => {
              const img = resolveAssetUrl(course.cover_image_url) ?? courseFallback;
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-card rounded-[10px] overflow-hidden shadow-card hover:shadow-elevated transition-[box-shadow] duration-300 group"
                >
                  <div className="h-36 overflow-hidden">
                    <img
                      src={img}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="font-heading text-lg font-medium text-foreground mb-0.5">{course.title}</h4>
                    <span className="font-body text-xs text-muted-foreground">{course.duration}</span>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed mt-2 mb-4 line-clamp-2">
                      {course.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setEnroll({ title: course.title, duration: course.duration, slug: course.slug })}
                      className="min-h-11 rounded-full bg-secondary px-6 py-2 font-body text-[15px] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      Enroll — {formatInr(course.price_inr)}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default CoursesFeatured;
