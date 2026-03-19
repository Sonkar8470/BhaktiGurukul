import { motion } from "framer-motion";

const AboutCTA = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Start Your Journey Today
          </h2>
          <p className="font-body text-base text-muted-foreground mb-8">
            Join our community and transform your life through spirituality and wisdom.
          </p>
          <button className="bg-gradient-gold text-primary-foreground font-body font-semibold text-base px-10 py-3.5 rounded-full shadow-elevated hover:opacity-90 transition-all hover:scale-105">
            Explore Courses
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutCTA;
