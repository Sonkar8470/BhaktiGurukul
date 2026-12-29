import { motion } from "framer-motion";

const TeachingsCTA = () => (
  <section className="py-16">
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="flex items-center justify-center gap-3 mb-6">
        <span className="w-16 h-px bg-primary/30" />
        <span className="text-primary text-lg">◆</span>
        <span className="w-16 h-px bg-primary/30" />
      </div>
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
        Ready to Transform Your Life?
      </h2>
      <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
        <button className="bg-gradient-gold text-primary-foreground font-body text-sm font-semibold px-8 py-3 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-150">
          Join Our Courses
        </button>
        <button className="bg-accent text-accent-foreground font-body text-sm font-semibold px-8 py-3 rounded-lg hover:bg-accent/85 active:scale-[0.97] transition-all duration-150">
          Start Your Journey
        </button>
      </div>
    </motion.div>
  </section>
);

export default TeachingsCTA;
