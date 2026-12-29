import { useState } from "react";
import { motion } from "framer-motion";
import courseMeditation from "@/assets/course-meditation.jpg";
import courseGita from "@/assets/course-gita.jpg";
import courseLifestyle from "@/assets/course-lifestyle.jpg";
import EnrollDialog from "./courses/EnrollDialog";

const courses = [
  { image: courseMeditation, title: "Meditation Mastery", duration: "20 days", price: "₹4,999" },
  { image: courseGita, title: "Bhagavad Gita Essentials", duration: "30 days", price: "₹5,999" },
  { image: courseLifestyle, title: "Spiritual Lifestyle Guide", duration: "20 days", price: "₹3,999" },
];

const CoursesSection = () => {
  const [enrollCourse, setEnrollCourse] = useState<{ title: string; duration?: string } | null>(null);

  return (
    <>
    <EnrollDialog open={!!enrollCourse} onOpenChange={(v) => !v && setEnrollCourse(null)} courseTitle={enrollCourse?.title ?? ""} courseDuration={enrollCourse?.duration} />
    <section className="py-20 bg-background" id="courses">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-5xl font-bold text-center text-foreground mb-4"
        >
          Learn Ancient Wisdom
        </motion.h2>
        <div className="w-24 h-[2px] bg-primary mx-auto mb-14" />

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {courses.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow group"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-1">{course.title}</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">{course.duration} · {course.price}</p>
                <button onClick={() => setEnrollCourse({ title: course.title, duration: course.duration })} className="bg-gradient-gold text-primary-foreground font-body text-sm font-medium px-5 py-2 rounded-full hover:opacity-90 transition-opacity">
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

export default CoursesSection;
