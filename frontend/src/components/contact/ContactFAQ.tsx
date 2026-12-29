import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionTitle from "@/components/site/SectionTitle";

const faqs = [
  {
    q: "How can I join a course?",
    a: "Browse our Courses page, select a course that resonates with you, and click 'Enroll Now'. You'll receive a confirmation email with all the details.",
  },
  {
    q: "Are online classes available?",
    a: "Yes! We offer both in-person sessions at our ashram and online live classes accessible from anywhere in the world.",
  },
  {
    q: "Can I visit the ashram?",
    a: "Absolutely. Our ashram in Vrindavan welcomes visitors daily. We recommend booking in advance for retreats and extended stays.",
  },
  {
    q: "Is there a community I can join?",
    a: "Yes, join our growing community of seekers. Subscribe to our newsletter or follow us on social media to stay connected.",
  },
  {
    q: "Do you offer personal spiritual guidance?",
    a: "We offer one-on-one guidance sessions with our teachers. Reach out through the contact form and we'll schedule a session for you.",
  },
];

const ContactFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-gradient-warm py-[50px]">
      <div className="mx-auto max-w-[843px] px-5">
        <SectionTitle>Frequently Asked Questions</SectionTitle>
        <p className="mb-8 mt-4 text-center font-body text-[15px] font-light text-foreground">
          Find quick answers to common questions about our courses and community.
        </p>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-[10px] shadow-soft overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-heading text-[15px] font-medium text-foreground pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5">
                        <p className="font-body text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;
