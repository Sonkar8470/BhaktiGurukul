import { motion } from "framer-motion";
import { Flower2, BookOpen, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Flower2,
    title: "Yoga & Meditation",
    description: "Find inner peace and balance through ancient yoga practices and guided meditation techniques.",
    cta: "Learn More",
  },
  {
    icon: BookOpen,
    title: "Spiritual Wisdom",
    description: "Timeless Vedic knowledge and teachings to illuminate your path toward self-realization.",
    cta: "Learn More",
  },
  {
    icon: HeartHandshake,
    title: "Life Coaching",
    description: "Personalized guidance for holistic growth — aligning mind, body, and spirit for a purposeful life.",
    cta: "Learn More",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-5xl font-bold text-center text-foreground mb-16"
        >
          Welcome
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-xl p-8 text-center shadow-card hover:shadow-elevated transition-shadow group"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <feature.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">{feature.description}</p>
              <button className="bg-gradient-gold text-primary-foreground font-body text-sm font-medium px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity">
                {feature.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
