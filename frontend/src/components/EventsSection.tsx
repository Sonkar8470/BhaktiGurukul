import { motion } from "framer-motion";
import eventRetreat from "@/assets/event-retreat.jpg";
import eventWorkshop from "@/assets/event-workshop.jpg";
import eventBliss from "@/assets/event-bliss.jpg";

const events = [
  { image: eventRetreat, title: "Mindfulness Retreat", date: "May 20 – 22", label: "May 20-22" },
  { image: eventWorkshop, title: "Bhakti Yoga Workshop", date: "June 5, 2024", label: "June 5, 2024" },
  { image: eventBliss, title: "Unlocking Inner Bliss", date: "July 12, 2024", label: "July 12" },
];

const EventsSection = () => {
  return (
    <section className="py-20 bg-secondary/50" id="events">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-5xl font-bold text-center text-foreground mb-4"
        >
          Upcoming Events
        </motion.h2>
        <div className="w-24 h-[2px] bg-primary mx-auto mb-14" />

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow group"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute top-3 left-3 bg-primary/90 text-primary-foreground text-xs font-body font-medium px-3 py-1 rounded-full">
                  {event.label}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-1">{event.title}</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">{event.date}</p>
                <button className="bg-gradient-gold text-primary-foreground font-body text-sm font-medium px-5 py-2 rounded-full hover:opacity-90 transition-opacity">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
