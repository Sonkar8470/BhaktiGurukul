import { motion } from "framer-motion";

const AboutIntro = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
            At Bhaktigurukul.com, we guide seekers on a path of inner peace and self-realization. Our mission is to inspire and
            support your spiritual growth, blending ancient wisdom with practical insights for today's world.
          </p>

          <div className="flex items-center justify-center gap-2 mt-10">
            <span className="w-8 h-px bg-primary/40" />
            <span className="text-primary text-lg">◆</span>
            <span className="w-8 h-px bg-primary/40" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutIntro;
