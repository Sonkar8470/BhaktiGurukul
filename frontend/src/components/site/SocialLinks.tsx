import { Facebook, Instagram, Youtube } from "lucide-react";
import { siteInfo } from "@/lib/siteInfo";
import { cn } from "@/lib/utils";

const socialLinks = [
  { label: "Facebook", icon: Facebook, url: siteInfo.social.facebook },
  { label: "Instagram", icon: Instagram, url: siteInfo.social.instagram },
  { label: "YouTube", icon: Youtube, url: siteInfo.social.youtube },
].filter((link) => link.url);

const SocialLinks = ({ className }: { className?: string }) =>
  socialLinks.length > 0 ? (
    <div className={cn("flex gap-1.5", className)}>
      {socialLinks.map(({ label, icon: Icon, url }) => (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-saffron text-primary hover:bg-primary hover:text-primary-foreground"
        >
          <Icon size={20} />
        </a>
      ))}
    </div>
  ) : null;

export default SocialLinks;
