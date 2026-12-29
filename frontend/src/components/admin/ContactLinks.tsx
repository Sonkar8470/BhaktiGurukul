import { Mail, Phone } from "lucide-react";

interface ContactLinksProps {
  email: string;
  phone: string | null;
  subject: string;
}

const linkClass = "inline-flex items-center gap-1.5 text-primary hover:underline break-all";

/** Opens the admin's own mail or phone app. */
const ContactLinks = ({ email, phone, subject }: ContactLinksProps) => (
  <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-body">
    <a className={linkClass} href={`mailto:${encodeURIComponent(email).replace("%40", "@")}?subject=${encodeURIComponent(subject)}`}>
      <Mail className="w-4 h-4 shrink-0" /> {email}
    </a>
    {phone && (
      <a className={linkClass} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
        <Phone className="w-4 h-4 shrink-0" /> {phone}
      </a>
    )}
  </div>
);

export default ContactLinks;
