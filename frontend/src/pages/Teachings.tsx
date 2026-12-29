import { useState, useMemo } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import TeachingsHero from "@/components/teachings/TeachingsHero";
import TeachingsFeatured from "@/components/teachings/TeachingsFeatured";
import TeachingsCTA from "@/components/teachings/TeachingsCTA";
import { teachingsPublicApi } from "@/api/index";
import type { TeachingDto, TeachingType } from "@/api/types/models";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Play, BookOpen, Mic2, Flower2 } from "lucide-react";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import thumbFallback from "@/assets/video-thumb-1.jpg";

const tabs = ["Videos", "Books", "Lectures", "Meditation"] as const;
type Tab = typeof tabs[number];

const tabToType = (tab: Tab): TeachingType => {
  switch (tab) {
    case "Videos":
      return "video";
    case "Books":
      return "book";
    case "Lectures":
      return "lecture";
    case "Meditation":
    default:
      return "meditation";
  }
};

const tabIcon = (tab: Tab) => {
  switch (tab) {
    case "Videos":
      return Play;
    case "Books":
      return BookOpen;
    case "Lectures":
      return Mic2;
    case "Meditation":
      return Flower2;
    default:
      return Play;
  }
};

const Teachings = () => {
  const [active, setActive] = useState<Tab>("Videos");

  const { data, isPending, isError } = useQuery({
    queryKey: ["teachings", "public"],
    queryFn: () => teachingsPublicApi.list({ page: 1, limit: 100 }),
  });

  const items = data?.items ?? [];

  const filtered = useMemo(
    () => items.filter((t) => t.type === tabToType(active)),
    [items, active],
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <TeachingsHero />

      <div className="container mx-auto px-4 lg:px-8 py-10">
        <div className="flex items-center justify-start sm:justify-center gap-1 mb-10 overflow-x-auto -mx-4 px-4 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              className={`font-body text-sm font-medium px-5 py-2 rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 ${
                active === tab
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {isError && (
          <p className="text-center text-muted-foreground font-body text-sm mb-10">Unable to load teachings.</p>
        )}
        {isPending ? (
          <p className="text-center py-16 text-muted-foreground font-body text-sm">Loading…</p>
        ) : (
          <div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              {(() => {
                const I = tabIcon(active);
                return <I className="w-6 h-6 text-primary" />;
              })()}
              Latest {active}
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.length === 0 ? (
                <p className="text-muted-foreground font-body text-sm col-span-full py-10 text-center">
                  No entries in this category yet.
                </p>
              ) : (
                filtered.map((t: TeachingDto, i: number) => {
                  const thumb = resolveAssetUrl(t.thumbnail_url) ?? thumbFallback;
                  const mins = t.duration_minutes ?? null;
                  const dur = mins != null ? `${mins} min` : "";

                  const open = () => {
                    if (t.resource_url) window.open(t.resource_url, "_blank", "noopener,noreferrer");
                  };

                  return (
                    <motion.div
                      key={t.id}
                      role="button"
                      tabIndex={0}
                      onClick={open}
                      onKeyDown={(e) => e.key === "Enter" && open()}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className="group cursor-pointer text-left border-0 bg-transparent p-0 w-full"
                    >
                      <div className="relative rounded-xl overflow-hidden shadow-card mb-3">
                        <img
                          src={thumb}
                          alt={t.title}
                          loading="lazy"
                          className="w-full aspect-[5/4] object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {tabToType(active) === "video" && (
                          <div className="absolute inset-0 bg-warm-brown/20 group-hover:bg-warm-brown/30 transition-colors flex items-center justify-center pointer-events-none">
                            <div className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Play className="text-primary-foreground ml-0.5" size={20} />
                            </div>
                          </div>
                        )}
                        {dur ? (
                          <span className="absolute bottom-2 left-2 bg-warm-brown/70 text-cream font-body text-xs px-2 py-0.5 rounded">
                            {dur}
                          </span>
                        ) : null}
                      </div>
                      <p className="font-body text-sm text-foreground font-medium leading-snug">{t.title}</p>
                      {t.description ? (
                        <p className="font-body text-xs text-muted-foreground mt-1 line-clamp-2">{t.description}</p>
                      ) : null}
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        )}

        <div className="flex items-center justify-center gap-2 my-12">
          <span className="w-2 h-2 rounded-full bg-primary/30" />
          <span className="w-2 h-2 rounded-full bg-primary/50" />
          <span className="w-2 h-2 rounded-full bg-primary/30" />
        </div>

        <TeachingsFeatured />
        <TeachingsCTA />
      </div>

      <SiteFooter />
    </div>
  );
};

export default Teachings;
