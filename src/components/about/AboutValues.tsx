import { motion } from "framer-motion";
import { Flower2, BookOpen, Sparkles, Leaf } from "lucide-react";

const values = [
  {
    icon: Flower2,
    title: "Devotion",
    description: "Dedication forms the unshakable foundation for lifelong spiritual growth and inner peace.",
  },
  {
    icon: BookOpen,
    title: "Discipline",
    description: "A harmonious practice of consistency to strengthen mind, body, and spirit each day.",
  },
  {
    icon: Sparkles,
    title: "Wisdom",
    description: "Integrating truthful knowledge and active awareness to illuminate your path forward.",
  },
  {
    icon: Leaf,
    title: "Simplicity",
    description: "Embracing the beauty of clarity, removing excess to uncover what truly matters.",
  },
];

const AboutValues = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="w-8 h-px bg-primary/40" />
          <span className="text-primary text-lg">◆</span>
          <span className="w-8 h-px bg-primary/40" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-14"
        >
          Our Core Values
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-7 text-center shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all border border-border"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <v.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{v.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutValues;
