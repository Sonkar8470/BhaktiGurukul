import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import HomeHero from "@/components/home/HomeHero";
import HomeIntro from "@/components/home/HomeIntro";
import HomeTopics from "@/components/home/HomeTopics";
import HomeStats from "@/components/home/HomeStats";
import HomePrograms from "@/components/home/HomePrograms";
import HomeWhy from "@/components/home/HomeWhy";
import HomeCourses from "@/components/home/HomeCourses";
import HomeStore from "@/components/home/HomeStore";
import HomeLatest from "@/components/home/HomeLatest";
import HomeVerses from "@/components/home/HomeVerses";

const Index = () => (
  <div className="min-h-screen bg-background">
    <SiteHeader />
    <main>
      <HomeHero />
      <HomeIntro />
      <HomeTopics />
      <HomeStats />
      <HomePrograms />
      <HomeWhy />
      <HomeCourses />
      <HomeStore />
      <div className="bg-grid">
        <HomeLatest />
        <HomeVerses />
      </div>
    </main>
    <SiteFooter />
  </div>
);

export default Index;
