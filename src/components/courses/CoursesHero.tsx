import { motion } from "framer-motion";
import heroGuru from "@/assets/courses-hero-guru.jpg";

const CoursesHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/15 via-saffron/10 to-background">
      <div className="container mx-auto px-4 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 max-w-lg"
          >
            <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-foreground leading-[1.1] mb-4">
              Explore Transformational Courses
            </h1>
            <p className="font-body text-base text-muted-foreground mb-8 max-w-md">
              Awaken your mind, body, and spirit with our online courses rooted in ancient Vedic wisdom.
            </p>
            <button className="bg-gradient-gold text-primary-foreground font-body text-sm font-semibold px-7 py-3 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-150">
              Start Learning Today
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0"
          >
            <img
              src={heroGuru}
              alt="Spiritual teacher meditating"
              className="w-72 lg:w-96 h-auto rounded-2xl shadow-elevated object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CoursesHero;
