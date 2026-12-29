import { useState } from "react";
import { z } from "zod";
import { Send } from "lucide-react";
import SectionTitle from "@/components/site/SectionTitle";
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
    const result = contactSchema.safeParse({ name: "", email: "", subject: "", message: "", ...form });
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
    <section className="bg-surface px-5 py-[50px]">
      <div>
        <SectionTitle className="text-foreground/75">Send Us a Message</SectionTitle>
        <p className="mx-auto mb-8 mt-4 max-w-[720px] text-center font-body text-[15px] font-light leading-relaxed text-muted-foreground">
          Whether you have a question about our courses, events, or spiritual teachings, we&apos;re here to help. Fill out
          the form and our team will respond within 24 hours.
        </p>
        <div className="relative mx-auto max-w-[843px]">
          <div className="absolute -right-4 -top-5 h-[78px] w-[78px] rounded-full bg-saffron/15" aria-hidden="true" />
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative space-y-5 rounded-xl border border-border bg-card p-5 sm:p-8"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="contact-name" className="font-body text-sm text-foreground">Full Name *</Label>
                <Input
                  id="contact-name"
                  value={form.name ?? ""}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Your name"
                  className="font-body text-base md:text-sm"
                />
                {errors.name && <p className="text-xs text-destructive font-body">{errors.name}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contact-email" className="font-body text-sm text-foreground">Email *</Label>
                <Input
                  type="email"
                  id="contact-email"
                  value={form.email ?? ""}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="your@email.com"
                  className="font-body text-base md:text-sm"
                />
                {errors.email && <p className="text-xs text-destructive font-body">{errors.email}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="contact-phone" className="font-body text-sm text-foreground">Phone (optional)</Label>
                <Input
                  type="tel"
                  id="contact-phone"
                  value={form.phone ?? ""}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                  className="font-body text-base md:text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contact-subject" className="font-body text-sm text-foreground">Subject *</Label>
                <Select value={form.subject ?? ""} onValueChange={(v) => updateField("subject", v)}>
                  <SelectTrigger id="contact-subject" className="font-body text-sm">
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
              <Label htmlFor="contact-message" className="font-body text-sm text-foreground">Message *</Label>
              <Textarea
                id="contact-message"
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
              className="h-11 w-full gap-2 rounded-full px-8 font-body text-[15px] sm:w-auto"
            >
              <Send className="w-4 h-4" />
              {isSubmitting ? "Sending…" : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
