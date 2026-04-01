import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface EnrollDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  courseTitle: string;
  courseDuration?: string;
}

const EnrollDialog = ({ open, onOpenChange, courseTitle, courseDuration }: EnrollDialogProps) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onOpenChange(false);
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) setSubmitted(false); }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Enroll in Course</DialogTitle>
          <DialogDescription className="font-body">
            {courseTitle} {courseDuration && `· ${courseDuration}`}
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-8 text-center space-y-2">
            <div className="text-3xl">🙏</div>
            <p className="font-heading text-lg font-semibold text-foreground">Enrollment Successful!</p>
            <p className="font-body text-sm text-muted-foreground">We'll send you the details shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="enroll-name">Full Name</Label>
              <Input id="enroll-name" placeholder="Enter your name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="enroll-email">Email</Label>
              <Input id="enroll-email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="enroll-phone">Phone Number</Label>
              <Input id="enroll-phone" type="tel" placeholder="+91 98765 43210" required />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-gold text-primary-foreground font-body text-sm font-semibold py-2.5 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all"
            >
              Confirm Enrollment
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EnrollDialog;
