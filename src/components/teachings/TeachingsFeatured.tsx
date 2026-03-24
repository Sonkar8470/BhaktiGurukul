import { motion } from "framer-motion";
import featuredImg from "@/assets/featured-teaching.jpg";

const TeachingsFeatured = () => (
  <section className="py-10">
    <div className="flex items-center gap-3 mb-6">
      <span className="w-10 h-px bg-border" />
      <h3 className="font-heading text-2xl font-bold text-foreground">Featured Teaching</h3>
      <span className="w-10 h-px bg-border" />
    </div>
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl overflow-hidden shadow-elevated group cursor-pointer"
    >
      <img src={featuredImg} alt="Awakening the Soul" loading="lazy" className="w-full h-64 md:h-80 object-cover group-hover:scale-[1.02] transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-r from-warm-brown/60 via-warm-brown/30 to-transparent flex items-center">
        <div className="p-8 md:p-12 max-w-md">
          <h4 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-2">Awakening the Soul</h4>
          <p className="font-body text-sm text-cream/80 mb-5">Begin Your Spiritual Transformation</p>
          <button className="bg-accent text-accent-foreground font-body text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-accent/85 active:scale-[0.97] transition-all duration-150">
            Learn More
          </button>
        </div>
      </div>
    </motion.div>
  </section>
);

export default TeachingsFeatured;
