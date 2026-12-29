import { motion } from "framer-motion";
import { useState } from "react";

const CommunitySection = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="py-20 bg-secondary/70 relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 25% 50%, hsl(36, 55%, 42%) 1px, transparent 1px), radial-gradient(circle at 75% 50%, hsl(36, 55%, 42%) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4"
        >
          Join Our Community
        </motion.h2>
        <div className="w-24 h-[2px] bg-primary mx-auto mb-6" />
        <p className="font-body text-muted-foreground mb-8 max-w-md mx-auto">
          Sign up for exclusive insights, free resources, and event updates.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto"
        >
          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-5 py-3 rounded-full bg-background border border-border font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button className="bg-gradient-gold text-primary-foreground font-body text-sm font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-opacity whitespace-nowrap">
            Subscribe
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CommunitySection;
