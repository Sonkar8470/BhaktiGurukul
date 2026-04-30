import { motion } from "framer-motion";
import { Play } from "lucide-react";
import videoThumb from "@/assets/video-teaching.jpg";

const VideoSection = () => {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-5xl font-bold text-center text-foreground mb-4"
        >
          Watch & Learn
        </motion.h2>
        <div className="w-24 h-[2px] bg-primary mx-auto mb-14" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-elevated group cursor-pointer"
        >
          <img
            src={videoThumb}
            alt="Guru teaching"
            className="w-full h-[500px] object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-warm-brown/30 group-hover:bg-warm-brown/40 transition-colors flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="text-primary-foreground ml-1" size={32} />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-warm-brown/80 to-transparent">
            <h3 className="font-heading text-2xl font-bold text-cream mb-2">The Path to Inner Awakening</h3>
            <p className="font-body text-sm text-cream/80">A special discourse on finding peace in the modern world</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
