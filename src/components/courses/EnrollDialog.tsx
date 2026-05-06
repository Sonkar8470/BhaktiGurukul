import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { enrolmentsPublicApi } from "@/api/index";
import { toast } from "@/hooks/use-toast";

interface EnrollDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  courseTitle: string;
  courseDuration?: string;
  courseSlug?: string;
}

const EnrollDialog = ({ open, onOpenChange, courseTitle, courseDuration, courseSlug }: EnrollDialogProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const reset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setSubmitted(false);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseSlug) {
      toast({
        title: "Course unavailable",
        description: "This course is not linked for online enrollment yet.",
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    try {
      await enrolmentsPublicApi.create({
        course_slug: courseSlug,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
      });
      setSubmitted(true);
      setTimeout(() => {
        reset();
        onOpenChange(false);
      }, 2000);
    } catch {
      toast({
        title: "Enrollment failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) reset();
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Enroll in Course</DialogTitle>
          <DialogDescription className="font-body">
            {courseTitle}
            {" "}
            {courseDuration && `· ${courseDuration}`}
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-8 text-center space-y-2">
            <div className="text-3xl">🙏</div>
            <p className="font-heading text-lg font-semibold text-foreground">Request received!</p>
            <p className="font-body text-sm text-muted-foreground">We&apos;ll contact you shortly with next steps.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="enroll-name">Full Name</Label>
              <Input
                id="enroll-name"
                placeholder="Enter your name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="enroll-email">Email</Label>
              <Input
                id="enroll-email"
                type="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="enroll-phone">Phone Number</Label>
              <Input
                id="enroll-phone"
                type="tel"
                placeholder="+91 98765 43210"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-gold text-primary-foreground font-body text-sm font-semibold py-2.5 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60"
            >
              {loading ? "Submitting…" : "Confirm Enrollment"}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EnrollDialog;
