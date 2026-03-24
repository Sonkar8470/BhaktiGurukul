import { motion } from "framer-motion";
import { Play } from "lucide-react";
import thumb1 from "@/assets/video-thumb-1.jpg";
import thumb2 from "@/assets/video-thumb-2.jpg";
import thumb3 from "@/assets/video-thumb-3.jpg";
import thumb4 from "@/assets/video-thumb-4.jpg";

const videos = [
  { image: thumb1, title: "Journey to Inner Peace", duration: "20:15" },
  { image: thumb2, title: "Understanding Karma", duration: "15:42" },
  { image: thumb3, title: "Secrets of the Bhagavad Gita", duration: "18:30" },
  { image: thumb4, title: "Power of Meditation", duration: "12:05" },
];

const TeachingsVideos = () => (
  <div>
    <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Latest Videos</h3>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {videos.map((v, i) => (
        <motion.div
          key={v.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: i * 0.07 }}
          className="group cursor-pointer"
        >
          <div className="relative rounded-xl overflow-hidden shadow-card mb-3">
            <img src={v.image} alt={v.title} loading="lazy" className="w-full aspect-[5/4] object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-warm-brown/20 group-hover:bg-warm-brown/30 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="text-primary-foreground ml-0.5" size={20} />
              </div>
            </div>
            <span className="absolute bottom-2 left-2 bg-warm-brown/70 text-cream font-body text-xs px-2 py-0.5 rounded">
              {v.duration}
            </span>
          </div>
          <p className="font-body text-sm text-foreground font-medium leading-snug">{v.title}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

export default TeachingsVideos;
