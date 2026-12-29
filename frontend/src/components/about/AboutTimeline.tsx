import { motion } from "framer-motion";

const milestones = [
  { year: "2001", title: "The Beginning", desc: "Dedicated years to exploring spiritual traditions and commenced teaching." },
  { year: "2010", title: "Spiritual Awakening", desc: "Deepened Vedic philosophy, meditation practices, and community outreach." },
  { year: "2015", title: "Expanding Our Mission", desc: "Established retreat centres connecting thousands of seekers worldwide." },
  { year: "2020", title: "Online Platform Launched", desc: "Brought timeless wisdom online, reaching students across every continent." },
];

const AboutTimeline = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-14"
        >
          Our Journey
        </motion.h2>

        {/* Desktop horizontal */}
        <div className="hidden md:block max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute top-6 left-0 right-0 h-px bg-primary/30" />
            <div className="grid grid-cols-4 gap-4">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="text-center pt-10 relative"
                >
                  <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-2 border-primary-foreground" />
                  <span className="font-heading text-2xl font-bold text-primary">{m.year}</span>
                  <h3 className="font-heading text-lg font-semibold text-foreground mt-2 mb-1">{m.title}</h3>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile vertical */}
        <div className="md:hidden space-y-8 relative pl-8">
          <div className="absolute top-0 bottom-0 left-3 w-px bg-primary/30" />
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[23px] top-1 w-3 h-3 rounded-full bg-primary border-2 border-primary-foreground" />
              <span className="font-heading text-xl font-bold text-primary">{m.year}</span>
              <h3 className="font-heading text-base font-semibold text-foreground mt-1">{m.title}</h3>
              <p className="font-body text-sm text-muted-foreground">{m.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-14">
          <span className="w-8 h-px bg-primary/40" />
          <span className="text-primary text-lg">◆</span>
          <span className="w-8 h-px bg-primary/40" />
        </div>
      </div>
    </section>
  );
};

export default AboutTimeline;
