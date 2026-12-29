import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useNewsletterSignup } from "@/hooks/useNewsletterSignup";
import { siteInfo } from "@/lib/siteInfo";
import SocialLinks from "./site/SocialLinks";
import SiteLogo from "./SiteLogo";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Teachings", href: "/teachings" },
  { label: "Courses", href: "/courses" },
  { label: "Events", href: "/events" },
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const SiteFooter = () => {
  const { email, setEmail, sending, handleSubmit } = useNewsletterSignup();

  return (
    <footer className="border-t-[10px] border-saffron bg-background font-body text-foreground">
      <div className="pb-5 pt-9 text-center">
        <SiteLogo />
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-10 md:grid-cols-2 lg:grid-cols-[2.2fr_1fr_1.6fr]">
        <div className="md:col-span-2 lg:col-span-1">
          <h2 className="max-w-[600px] text-lg leading-snug">
            Be the first to find out about the newest courses, workshops and community activities!
          </h2>
          <form onSubmit={handleSubmit} className="mt-5 flex max-w-[495px]">
            <input
              type="email"
              required
              maxLength={255}
              autoComplete="email"
              aria-label="Email address"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 min-w-0 flex-1 rounded-l-[10px] border border-r-0 border-saffron bg-card px-4 text-base placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            />
            <button
              type="submit"
              disabled={sending}
              className="h-12 rounded-r-[10px] bg-primary px-5 font-medium uppercase text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 sm:px-8"
            >
              {sending ? "Sending" : "Submit"}
            </button>
          </form>
          <SocialLinks className="mt-5" />
        </div>

        <nav aria-label="Quick links">
          <h2 className="mb-3 text-gold">Quick Links</h2>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="inline-block py-[5px] hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-gold">Contact Us</h2>
          <ul className="space-y-4">
            <li>
              <a href={`tel:${siteInfo.phone.replace(/\s/g, "")}`} className="flex items-center gap-4 hover:text-primary">
                <Phone size={18} className="shrink-0 text-gold" aria-hidden="true" /> {siteInfo.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteInfo.email}`} className="flex items-center gap-4 hover:text-primary">
                <Mail size={18} className="shrink-0 text-gold" aria-hidden="true" /> {siteInfo.email}
              </a>
            </li>
            <li className="flex gap-4">
              <MapPin size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <span>
                <strong className="font-semibold">{siteInfo.addressName}</strong>, {siteInfo.address}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <p className="border-t border-border px-5 py-5 text-center text-sm uppercase">
        Copyright © {new Date().getFullYear()} Bhakti Gurukul
      </p>
    </footer>
  );
};

export default SiteFooter;
