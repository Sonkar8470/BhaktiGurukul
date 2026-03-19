import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import EventsSection from "@/components/EventsSection";
import CoursesSection from "@/components/CoursesSection";
import VideoSection from "@/components/VideoSection";
import BlogSection from "@/components/BlogSection";
import CommunitySection from "@/components/CommunitySection";
import SiteFooter from "@/components/SiteFooter";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <HeroSection />
      <FeaturesSection />
      <EventsSection />
      <CoursesSection />
      <VideoSection />
      <BlogSection />
      <CommunitySection />
      <SiteFooter />
    </div>
  );
};

export default Index;
