import { motion } from "framer-motion";

const CoursesCTA = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-xl mx-auto"
        >
          <span className="text-4xl mb-4 block">🪷</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
            Start Your Spiritual Journey Today
          </h2>
          <p className="font-body text-base text-muted-foreground mb-8">
            Embark on a path of growth and transformation with our trusted guidance and community.
          </p>
          <button className="bg-gradient-gold text-primary-foreground font-body text-sm font-semibold px-8 py-3 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-150">
            Browse All Courses
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesCTA;
