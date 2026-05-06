import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Teachings", href: "/teachings" },
  { label: "Courses", href: "/courses" },
  { label: "Events", href: "/events" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const routePreloaders: Record<string, () => Promise<unknown>> = {
  "/about": () => import("@/pages/About"),
  "/teachings": () => import("@/pages/Teachings"),
  "/courses": () => import("@/pages/Courses"),
  "/events": () => import("@/pages/Events"),
  "/blog": () => import("@/pages/Blog"),
  "/contact": () => import("@/pages/Contact"),
};

const SiteHeader = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const prefetchRoute = (href: string) => {
    routePreloaders[href]?.();
  };

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl text-primary">☸</span>
          <span className="font-heading text-xl font-semibold text-foreground tracking-wide">BhaktiGurukul</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onMouseEnter={() => prefetchRoute(link.href)}
              onFocus={() => prefetchRoute(link.href)}
              onTouchStart={() => prefetchRoute(link.href)}
              className="font-body text-sm tracking-wide text-foreground/80 hover:text-primary transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <button className="bg-gradient-gold text-primary-foreground font-body text-sm font-medium px-5 py-2 rounded-full hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-background border-b border-border animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col px-6 py-4 gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onMouseEnter={() => prefetchRoute(link.href)}
                onFocus={() => prefetchRoute(link.href)}
                onTouchStart={() => prefetchRoute(link.href)}
                className="font-body text-sm text-foreground/80 hover:text-primary py-2"
              >
                {link.label}
              </Link>
            ))}
            <button className="bg-gradient-gold text-primary-foreground font-body text-sm font-medium px-5 py-2.5 rounded-full mt-2 w-fit">
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
