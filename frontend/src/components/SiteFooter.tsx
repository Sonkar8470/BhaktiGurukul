import { Facebook, Instagram, Youtube } from "lucide-react";

const footerLinks = [
  { heading: "Explore", links: ["About", "Teachings", "Courses", "Events"] },
  { heading: "Resources", links: ["Blog", "Videos", "Newsletter", "FAQ"] },
  { heading: "Connect", links: ["Contact", "Community", "Support", "Donate"] },
];

const SiteFooter = () => {
  return (
    <footer className="bg-warm-brown text-cream/80 py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl text-gold-light">☸</span>
              <span className="font-heading text-xl font-semibold text-cream">Bhaktigurukul.com</span>
            </div>
            <p className="font-body text-sm text-cream/60 leading-relaxed mb-6">
              Guiding seekers on the path of spiritual awakening through ancient wisdom and modern practice.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-cream/10 flex items-center justify-center text-cream/60 hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.heading}>
              <h4 className="font-heading text-lg font-semibold text-cream mb-4">{group.heading}</h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="font-body text-sm text-cream/60 hover:text-gold-light transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-cream/10 pt-8 text-center">
          <p className="font-body text-xs text-cream/40">
            © 2024 Bhaktigurukul.com. All rights reserved. Spreading light through wisdom.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
