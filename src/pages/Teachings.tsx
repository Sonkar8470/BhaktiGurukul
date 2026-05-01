import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import TeachingsHero from "@/components/teachings/TeachingsHero";
import TeachingsVideos from "@/components/teachings/TeachingsVideos";
import TeachingsBooks from "@/components/teachings/TeachingsBooks";
import TeachingsLectures from "@/components/teachings/TeachingsLectures";
import TeachingsMeditation from "@/components/teachings/TeachingsMeditation";
import TeachingsFeatured from "@/components/teachings/TeachingsFeatured";
import TeachingsCTA from "@/components/teachings/TeachingsCTA";

const tabs = ["Videos", "Books", "Lectures", "Meditation"] as const;
type Tab = typeof tabs[number];

const Teachings = () => {
  const [active, setActive] = useState<Tab>("Videos");

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <TeachingsHero />

      <div className="container mx-auto px-4 lg:px-8 py-10">
        {/* Category Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-1 mb-10 overflow-x-auto -mx-4 px-4 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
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

        {/* Tab Content */}
        {active === "Videos" && <TeachingsVideos />}
        {active === "Books" && <TeachingsBooks />}
        {active === "Lectures" && <TeachingsLectures />}
        {active === "Meditation" && <TeachingsMeditation />}

        {/* Divider */}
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
