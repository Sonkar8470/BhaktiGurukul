import { useState } from "react";
import { contactPublicApi } from "@/api/index";
import { toast } from "@/hooks/use-toast";

/** There is no newsletter list yet, so sign-ups arrive in the admin Messages inbox. */
export function useNewsletterSignup() {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await contactPublicApi.submit({
        name: "Newsletter sign-up",
        email: email.trim(),
        subject: "Newsletter sign-up",
        message: "Please add me to the newsletter.",
      });
      setEmail("");
      toast({ title: "Thank you!", description: "We will keep you updated." });
    } catch {
      toast({ title: "Sign-up failed", description: "Please try again later.", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  return { email, setEmail, sending, handleSubmit };
}
