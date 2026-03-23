import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

const infoCards = [
  {
    icon: Mail,
    title: "Email Us",
    detail: "info@vrajesh.com",
    sub: "We respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+91 98765 43210",
    sub: "Mon–Sat, 9 AM – 6 PM IST",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "Vrindavan Ashram",
    sub: "Mathura, Uttar Pradesh, India",
  },
  {
    icon: Clock,
    title: "Office Hours",
    detail: "Mon – Sat",
    sub: "9:00 AM – 6:00 PM IST",
  },
];

const ContactInfo = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {infoCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl border border-border p-6 text-center hover:shadow-card transition-shadow group"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
              <card.icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground mb-1">
              {card.title}
            </h3>
            <p className="font-body text-sm font-medium text-foreground">{card.detail}</p>
            <p className="font-body text-xs text-muted-foreground mt-1">{card.sub}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ContactInfo;
