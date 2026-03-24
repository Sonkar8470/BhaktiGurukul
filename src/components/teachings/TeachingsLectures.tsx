import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ChevronRight, ChevronDown } from "lucide-react";
import gitaCover from "@/assets/gita-series-cover.jpg";

const episodes = [
  { title: "Episode 1: Introduction to the Gita", duration: "24:32" },
  { title: "Episode 2: The Path of Karma", duration: "24:32" },
  { title: "Episode 3: Beyond the Dualities", duration: "24:32" },
  { title: "Episode 4: The Yoga of Knowledge", duration: "22:18" },
  { title: "Episode 5: Surrender and Devotion", duration: "26:45" },
];

const TeachingsLectures = () => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? episodes : episodes.slice(0, 3);

  return (
    <div>
      <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Bhagavad Gita Series</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl shadow-card p-5 flex flex-col">
          <div className="flex-1 space-y-1">
            <AnimatePresence initial={false}>
              {visible.map((ep, i) => (
                <motion.div
                  key={ep.title}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0 group cursor-pointer hover:bg-secondary/40 rounded px-2 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Play size={14} className="text-primary flex-shrink-0" />
                    <span className="font-body text-sm text-foreground">{ep.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-body text-xs text-muted-foreground">{ep.duration}</span>
                    <ChevronRight size={14} className="text-muted-foreground" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-4 bg-gradient-gold text-primary-foreground font-body text-sm font-semibold px-6 py-2 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-150 flex items-center gap-1 self-start"
          >
            {expanded ? "Show Less" : "Play More"}
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-xl overflow-hidden shadow-card"
        >
          <img src={gitaCover} alt="Bhagavad Gita Series" loading="lazy" className="w-full h-full object-cover min-h-[240px]" />
        </motion.div>
      </div>
    </div>
  );
};

export default TeachingsLectures;
