import { motion } from "framer-motion";
import thumb4 from "@/assets/video-thumb-4.jpg";
import thumb1 from "@/assets/video-thumb-1.jpg";

const meditations = [
  { image: thumb4, title: "Morning Meditation", duration: "15:00", description: "Start your day with a guided meditation for clarity and energy." },
  { image: thumb1, title: "Evening Wind Down", duration: "20:00", description: "Release the stress of the day and prepare for restful sleep." },
  { image: thumb4, title: "Breathwork for Calm", duration: "10:00", description: "Pranayama techniques to restore inner balance and peace." },
  { image: thumb1, title: "Deep Relaxation", duration: "25:00", description: "A guided yoga nidra session for total body relaxation." },
];

const TeachingsMeditation = () => (
  <div>
    <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Guided Meditations</h3>
    <div className="grid sm:grid-cols-2 gap-5">
      {meditations.map((m, i) => (
        <motion.div
          key={m.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: i * 0.07 }}
          className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow duration-300 flex group"
        >
          <div className="w-32 flex-shrink-0 overflow-hidden">
            <img src={m.image} alt={m.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="p-4 flex flex-col justify-center">
            <h4 className="font-heading text-base font-bold text-foreground mb-0.5">{m.title}</h4>
            <span className="font-body text-xs text-muted-foreground mb-1">{m.duration}</span>
            <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2">{m.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default TeachingsMeditation;
