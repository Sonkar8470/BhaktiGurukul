import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { contactPublicApi } from "@/api/index";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(20).optional(),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().trim().min(1, "Message is required").max(2000, "Message is too long"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const subjects = [
  "General Inquiry",
  "Course Information",
  "Event Registration",
  "Spiritual Guidance",
  "Partnership",
  "Other",
];

const ContactForm = () => {
  const [form, setForm] = useState<Partial<ContactFormData>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[String(err.path[0])] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setIsSubmitting(true);
    contactPublicApi
      .submit({
        name: result.data.name,
        email: result.data.email,
        phone: result.data.phone ?? null,
        subject: result.data.subject,
        message: result.data.message,
      })
      .then(() => {
        setForm({});
        toast({ title: "Message sent!", description: "We'll get back to you soon. 🙏" });
      })
      .catch(() => {
        toast({
          title: "Could not send",
          description: "Check your connection or try again shortly.",
          variant: "destructive",
        });
      })
      .finally(() => setIsSubmitting(false));
  };

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-12">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col justify-center"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Send Us a Message
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              Whether you have a question about our courses, events, or spiritual teachings — we're here to help. Fill
              out the form and our team will respond within 24 hours.
            </p>
            <div className="w-16 h-1 rounded-full bg-primary" />
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-card rounded-2xl border border-border p-8 shadow-card space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label className="font-body text-sm text-foreground">Full Name *</Label>
                <Input
                  value={form.name ?? ""}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Your name"
                  className="font-body text-sm"
                />
                {errors.name && <p className="text-xs text-destructive font-body">{errors.name}</p>}
              </div>
              <div className="space-y-1.5">
                <Label className="font-body text-sm text-foreground">Email *</Label>
                <Input
                  type="email"
                  value={form.email ?? ""}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="your@email.com"
                  className="font-body text-sm"
                />
                {errors.email && <p className="text-xs text-destructive font-body">{errors.email}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label className="font-body text-sm text-foreground">Phone (optional)</Label>
                <Input
                  type="tel"
                  value={form.phone ?? ""}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                  className="font-body text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="font-body text-sm text-foreground">Subject *</Label>
                <Select value={form.subject ?? ""} onValueChange={(v) => updateField("subject", v)}>
                  <SelectTrigger className="font-body text-sm">
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((s) => (
                      <SelectItem key={s} value={s} className="font-body">{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.subject && <p className="text-xs text-destructive font-body">{errors.subject}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="font-body text-sm text-foreground">Message *</Label>
              <Textarea
                value={form.message ?? ""}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Tell us how we can help you…"
                rows={5}
                className="font-body text-sm resize-none"
              />
              {errors.message && <p className="text-xs text-destructive font-body">{errors.message}</p>}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-body text-sm gap-2"
            >
              <Send className="w-4 h-4" />
              {isSubmitting ? "Sending…" : "Send Message"}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
