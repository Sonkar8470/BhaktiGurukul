import { motion } from "framer-motion";
import heroBg from "@/assets/teachings-hero-bg.jpg";

const TeachingsHero = () => {
  return (
    <section className="relative overflow-hidden">
      <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" width={1920} height={600} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      <div className="relative container mx-auto px-4 lg:px-8 py-20 lg:py-28 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4"
        >
          Explore Our Teachings
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-base md:text-lg text-muted-foreground max-w-lg mx-auto mb-8"
        >
          Discover wisdom through videos, books, and lectures to guide your spiritual journey.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-gold text-primary-foreground font-body text-sm font-semibold px-8 py-3 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-150"
        >
          Start Learning
        </motion.button>
      </div>
    </section>
  );
};

export default TeachingsHero;
