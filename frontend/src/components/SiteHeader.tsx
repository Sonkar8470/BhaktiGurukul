import { useState } from "react";
import { ChevronDown, Menu, ShoppingCart, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { useProducts } from "@/hooks/useProducts";
import SiteLogo from "./SiteLogo";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Teachings", href: "/teachings" },
  { label: "Courses", href: "/courses" },
  { label: "Events", href: "/events" },
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const routePreloaders: Record<string, () => Promise<unknown>> = {
  "/about": () => import("@/pages/About"),
  "/teachings": () => import("@/pages/Teachings"),
  "/courses": () => import("@/pages/Courses"),
  "/events": () => import("@/pages/Events"),
  "/shop": () => import("@/pages/Shop"),
  "/blog": () => import("@/pages/Blog"),
  "/contact": () => import("@/pages/Contact"),
};

const SiteHeader = () => {
  const { count, setIsOpen: setCartOpen } = useCart();
  const { categories } = useProducts();
  const [mobileOpen, setMobileOpen] = useState(false);

  const prefetchHandlers = (href: string) => {
    const prefetch = () => routePreloaders[href]?.();
    return { onMouseEnter: prefetch, onFocus: prefetch, onTouchStart: prefetch };
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-ivory">
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between gap-4 px-5 lg:h-[94px]">
        <SiteLogo />

        <nav aria-label="Main" className="hidden items-center xl:flex">
          {navLinks.map((link) => {
            const hasMenu = link.href === "/shop" && categories.length > 0;
            return (
              <div key={link.label} className="group relative">
                <NavLink
                  to={link.href}
                  end={link.href === "/"}
                  {...prefetchHandlers(link.href)}
                  className={({ isActive }) =>
                    `flex items-center gap-1 border-b-[3px] px-3 py-3 font-body text-[15px] font-medium uppercase transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive ? "border-saffron text-primary" : "border-transparent text-foreground"
                    }`
                  }
                >
                  {link.label}
                  {hasMenu && <ChevronDown size={16} aria-hidden="true" />}
                </NavLink>
                {hasMenu && (
                  // Opens on hover, and on keyboard focus.
                  <ul className="invisible absolute left-0 top-full max-h-[70vh] min-w-[200px] overflow-y-auto border-t-2 border-saffron bg-card py-2 opacity-0 shadow-card transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {categories.map((category) => (
                      <li key={category}>
                        <Link
                          to={`/shop?category=${encodeURIComponent(category)}`}
                          onClick={(e) => e.currentTarget.blur()}
                          className="block px-5 py-2.5 font-body text-[15px] text-foreground hover:bg-secondary hover:text-primary focus-visible:bg-secondary focus-visible:outline-none"
                        >
                          {category}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            className="relative inline-flex min-h-11 items-center gap-2 rounded-[5px] border border-saffron px-3 font-body font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5"
          >
            <span className="hidden sm:inline">Cart</span> <ShoppingCart size={18} aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] text-primary-foreground ring-2 ring-ivory">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded bg-primary text-primary-foreground xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b border-border bg-ivory py-2 shadow-card animate-in fade-in slide-in-from-top-2 duration-200 xl:hidden"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.href}
              end={link.href === "/"}
              onClick={() => setMobileOpen(false)}
              {...prefetchHandlers(link.href)}
              className={({ isActive }) =>
                `block border-l-4 px-5 py-3 font-body text-[15px] font-medium uppercase ${
                  isActive ? "border-saffron bg-secondary text-primary" : "border-transparent text-foreground"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
