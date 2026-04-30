import { lazy, Suspense } from "react";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";

const EventsSection = lazy(() => import("@/components/EventsSection"));
const CoursesSection = lazy(() => import("@/components/CoursesSection"));
const VideoSection = lazy(() => import("@/components/VideoSection"));
const BlogSection = lazy(() => import("@/components/BlogSection"));
const CommunitySection = lazy(() => import("@/components/CommunitySection"));
const SiteFooter = lazy(() => import("@/components/SiteFooter"));

const SectionLoader = () => <div className="py-12" aria-hidden="true" />;

const Index = () => {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <HeroSection />
      <FeaturesSection />
      <Suspense fallback={<SectionLoader />}>
        <EventsSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <CoursesSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <VideoSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <BlogSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <CommunitySection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <SiteFooter />
      </Suspense>
    </div>
  );
};

export default Index;
