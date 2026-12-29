import { motion } from "framer-motion";
import contactHeroBg from "@/assets/contact-hero-bg.jpg";

const ContactHero = () => (
  <section className="relative h-[50vh] min-h-[360px] flex items-center justify-center overflow-hidden">
    <img
      src={contactHeroBg}
      alt="Peaceful sunrise over mountains"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={800}
    />
    <div className="absolute inset-0 bg-gradient-hero" />
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 text-center px-4"
    >
      <h1 className="font-heading text-5xl md:text-6xl font-bold text-cream mb-4">
        Get in Touch
      </h1>
      <p className="font-body text-lg text-cream/80 max-w-xl mx-auto">
        We'd love to hear from you. Reach out for guidance, questions, or to begin your spiritual journey.
      </p>
    </motion.div>
  </section>
);

export default ContactHero;
