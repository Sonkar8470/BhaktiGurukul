import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { siteInfo } from "@/lib/siteInfo";

const infoCards = [
  {
    icon: Mail,
    title: "Email Us",
    detail: siteInfo.email,
    sub: "We respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: siteInfo.phone,
    sub: "Mon–Sat, 9 AM – 6 PM IST",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    detail: siteInfo.addressName,
    sub: siteInfo.address,
  },
  {
    icon: Clock,
    title: "Office Hours",
    detail: "Mon – Sat",
    sub: "9:00 AM – 6:00 PM IST",
  },
];

const ContactInfo = () => (
  <section className="bg-stripes">
    <div className="mx-auto grid max-w-[1320px] gap-6 px-5 py-[30px] sm:grid-cols-2 lg:grid-cols-4">
      {infoCards.map(({ icon: Icon, title, detail, sub }) => (
        <div key={title} className="rounded-[10px] bg-card p-[26px] text-center shadow-card">
          <span className="mx-auto flex h-[45px] w-[43px] items-center justify-center rounded-[5px] bg-saffron/15 text-gold">
            <Icon size={24} aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-heading text-lg font-medium text-gold">{title}</h2>
          <p className="mt-2 break-words font-body text-[15px] text-foreground">{detail}</p>
          <p className="mt-1 font-body text-[13px] text-muted-foreground">{sub}</p>
        </div>
      ))}
    </div>
  </section>
);

export default ContactInfo;
