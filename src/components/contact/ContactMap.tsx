import { motion } from "framer-motion";

const ContactMap = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
          Find Us
        </h2>
        <p className="font-body text-muted-foreground max-w-lg mx-auto">
          Visit our ashram in the sacred land of Vrindavan for an immersive spiritual experience.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl overflow-hidden border border-border shadow-card"
      >
        <iframe
          title="Vrindavan Ashram Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56616.65877879948!2d77.65!3d27.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39736f2b7b1a3e0d%3A0x4b0dce7da9f0d39a!2sVrindavan%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          className="w-full h-[400px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </motion.div>
    </div>
  </section>
);

export default ContactMap;
