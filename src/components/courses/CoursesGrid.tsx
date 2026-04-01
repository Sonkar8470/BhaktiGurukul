import { useState } from "react";
import { motion } from "framer-motion";
import coursePranayama from "@/assets/course-pranayama.jpg";
import courseYogaPeace from "@/assets/course-yoga-peace.jpg";
import courseYogicLifestyle from "@/assets/course-yogic-lifestyle.jpg";
import courseHealthy from "@/assets/course-healthy-mind.jpg";
import EnrollDialog from "./EnrollDialog";

const courses = [
  {
    image: coursePranayama,
    title: "Mastering Pranayama",
    duration: "4 Weeks",
    excerpt: "Discover the art of yogic breathing techniques to energize your body and calm your mind through daily practice.",
    category: "yoga",
  },
  {
    image: courseYogaPeace,
    title: "Yoga for Inner Peace",
    duration: "6 Weeks",
    excerpt: "Learn the foundations of yoga practice along with your current lifestyle, integrating movement with mindfulness.",
    category: "yoga",
  },
  {
    image: courseYogicLifestyle,
    title: "Living the Yogic Lifestyle",
    duration: "5 Weeks",
    excerpt: "Transform your daily routines with holistic practices that balance physical wellness, mental clarity, and purpose.",
    category: "lifestyle",
  },
  {
    image: courseHealthy,
    title: "Healthy Mind, Healthy Body",
    duration: "5 Weeks",
    excerpt: "Using wisdom of Ayurveda and modern wellness to create sustainable habits for physical and mental well-being.",
    category: "lifestyle",
  },
];

interface CoursesGridProps {
  category: string;
}

const CoursesGrid = ({ category }: CoursesGridProps) => {
  const [enrollCourse, setEnrollCourse] = useState<{ title: string; duration?: string } | null>(null);
  const filtered = category === "all" ? courses : courses.filter(c => c.category === category);

  if (filtered.length === 0) return null;

  return (
    <>
    <EnrollDialog open={!!enrollCourse} onOpenChange={(v) => !v && setEnrollCourse(null)} courseTitle={enrollCourse?.title ?? ""} courseDuration={enrollCourse?.duration} />
    <section className="py-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((course, i) => (
          <motion.div
            key={course.title}
            initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-[box-shadow] duration-300 group"
          >
            <div className="h-40 overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>
            <div className="p-5">
              <h4 className="font-heading text-base font-bold text-foreground leading-snug mb-0.5">{course.title}</h4>
              <span className="font-body text-xs text-muted-foreground">{course.duration}</span>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mt-2 mb-4 line-clamp-2">
                {course.excerpt}
              </p>
              <button onClick={() => setEnrollCourse({ title: course.title, duration: course.duration })} className="bg-accent text-accent-foreground font-body text-sm font-semibold px-5 py-2 rounded-lg hover:bg-accent/85 active:scale-[0.97] transition-all duration-150">
                Enroll Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
    </>
  );
};

export default CoursesGrid;
