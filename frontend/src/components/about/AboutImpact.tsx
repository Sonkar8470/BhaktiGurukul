import { motion } from "framer-motion";
import communityImg from "@/assets/community-impact.jpg";

const stats = [
  { value: "10,000+", label: "Dedicated Students" },
  { value: "500+", label: "Transformative Events" },
  { value: "100+", label: "Online Courses" },
];

const AboutImpact = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-14"
        >
          Making an Impact
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-4">
                <span className="font-heading text-3xl md:text-4xl font-bold text-primary">{s.value}</span>
                <span className="font-body text-base text-muted-foreground">{s.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={communityImg}
              alt="Vrajesh community gathering"
              className="w-full rounded-2xl shadow-card object-cover aspect-video"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutImpact;
