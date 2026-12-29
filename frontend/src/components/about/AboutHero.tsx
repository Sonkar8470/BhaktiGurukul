import { motion } from "framer-motion";
import heroBg from "@/assets/about-hero-bg.jpg";
import guruImg from "@/assets/guru-portrait.jpg";

const AboutHero = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Spiritual landscape" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-warm-brown/40" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-4">
              A Journey of Spiritual Transformation
            </h1>
            <p className="font-body text-lg text-cream/85 mb-8 max-w-lg">
              Wisdom for the Modern Life
            </p>
            <button className="bg-gradient-gold text-primary-foreground font-body font-semibold text-base px-8 py-3.5 rounded-full shadow-elevated hover:opacity-90 transition-all hover:scale-105">
              Join the Movement
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex justify-end"
          >
            <img
              src={guruImg}
              alt="Vrajesh Das - Spiritual Teacher"
              className="h-[480px] object-cover rounded-2xl shadow-elevated"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
