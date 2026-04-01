import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Quote } from "lucide-react";
import courseBhagavadGita from "@/assets/course-bhagavad-gita.jpg";
import courseFoundations from "@/assets/course-foundations-meditation.jpg";
import courseYogaPeace from "@/assets/course-yoga-peace.jpg";
import EnrollDialog from "./EnrollDialog";

const sideCourses = [
  {
    image: courseFoundations,
    title: "Foundations of Meditation",
    duration: "4 Weeks",
    excerpt: "Learn the essential practices of meditation, from breathwork to mindfulness, building a solid foundation for inner peace.",
  },
  {
    image: courseYogaPeace,
    title: "Yoga for Inner Peace",
    duration: "6 Weeks",
    excerpt: "Beginning from gentle asanas to advanced flows, this course integrates yogic philosophy with physical practice for holistic well-being.",
  },
];

const CoursesFeatured = () => {
  const [enrollCourse, setEnrollCourse] = useState<{ title: string; duration?: string } | null>(null);

  return (
    <>
    <EnrollDialog open={!!enrollCourse} onOpenChange={(v) => !v && setEnrollCourse(null)} courseTitle={enrollCourse?.title ?? ""} courseDuration={enrollCourse?.duration} />
    <section className="py-10">
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Featured large card */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-[box-shadow] duration-300 group"
        >
          <div className="flex flex-col sm:flex-row h-full">
            <div className="sm:w-2/5 h-52 sm:h-auto overflow-hidden">
              <img
                src={courseBhagavadGita}
                alt="Bhagavad Gita for Modern Life"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>
            <div className="sm:w-3/5 p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground leading-snug mb-2">
                  Bhagavad Gita for Modern Life
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                  Learn the timeless wisdom of the Bhagavad Gita to navigate life's challenges with clarity and purpose.
                </p>
                <button onClick={() => setEnrollCourse({ title: "Bhagavad Gita for Modern Life", duration: "8 Weeks" })} className="bg-gradient-gold text-primary-foreground font-body text-sm font-semibold px-6 py-2.5 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-150 mb-4">
                  Enroll Now
                </button>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-body text-xs text-muted-foreground">
                  <Calendar size={14} />
                  <span>8 Weeks</span>
                </div>
                <div className="flex items-start gap-2">
                  <Quote size={14} className="text-primary/60 mt-0.5 flex-shrink-0" />
                  <p className="font-body text-xs italic text-muted-foreground leading-relaxed">
                    "This course is transforming my life! Vrajesh Das' teachings are profound and practical."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Two side cards */}
        <div className="grid gap-6">
          {sideCourses.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-[box-shadow] duration-300 group"
            >
              <div className="h-36 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="p-5">
                <h4 className="font-heading text-lg font-bold text-foreground mb-0.5">{course.title}</h4>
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
      </div>
    </section>
    </>
  );
};

export default CoursesFeatured;
