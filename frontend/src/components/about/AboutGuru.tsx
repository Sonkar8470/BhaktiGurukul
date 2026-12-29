import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import guruImg from "@/assets/guru-portrait.jpg";

const teachings = [
  "Teachings on Mindfulness & Meditation",
  "Bhagavad Gita & Philosophy",
  "Living with Compassion",
];

const AboutGuru = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={guruImg}
              alt="Vrajesh Das"
              className="w-full max-w-sm rounded-2xl shadow-card object-cover aspect-[3/4]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
              Meet Our Teacher
            </h2>
            <p className="font-heading text-xl text-primary font-semibold mb-1">Vrajesh Das</p>
            <p className="font-body text-sm text-muted-foreground mb-6">Spiritual Guide & Mentor</p>

            <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
              With over 20 years of teaching experience, Vrajesh Das has dedicated his life to sharing the timeless
              wisdom of the Vedic tradition. His approach blends classical philosophy with contemporary understanding,
              making ancient knowledge accessible to modern seekers.
            </p>

            <ul className="space-y-3">
              {teachings.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-accent shrink-0" />
                  <span className="font-body text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutGuru;
