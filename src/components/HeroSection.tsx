import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import guruImg from "@/assets/guru-meditation.png";
import yogaWoman from "@/assets/yoga-woman.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Spiritual landscape"
          className="w-full h-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-3 items-end gap-8">
          {/* Guru */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <img
              src={guruImg}
              alt="Spiritual guru in meditation"
              className="h-[500px] object-contain drop-shadow-2xl"
              loading="lazy"
              fetchPriority="low"
              decoding="async"
            />
          </motion.div>

          {/* Center text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-center py-16 lg:py-0"
          >
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-6 drop-shadow-lg">
              Transform Your Life Through{" "}
              <span className="italic text-gold-light">Spirituality & Yoga</span>
            </h1>
            <p className="font-body text-lg text-cream/90 mb-8 tracking-wide">
              Wisdom for the Modern Age · Discover Your Inner Peace & Purpose
            </p>
            <button className="bg-gradient-gold text-primary-foreground font-body font-semibold text-base px-8 py-3.5 rounded-full shadow-elevated hover:opacity-90 transition-all hover:scale-105">
              Get Started
            </button>
          </motion.div>

          {/* Yoga woman */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <img
              src={yogaWoman}
              alt="Woman meditating"
              className="h-[450px] object-contain drop-shadow-2xl"
              loading="lazy"
              fetchPriority="low"
              decoding="async"
            />
          </motion.div>
        </div>
      </div>

      {/* Decorative wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z" fill="hsl(38, 33%, 96%)" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
