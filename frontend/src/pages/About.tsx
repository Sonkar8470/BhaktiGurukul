import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutGuru from "@/components/about/AboutGuru";
import AboutValues from "@/components/about/AboutValues";
import AboutTimeline from "@/components/about/AboutTimeline";
import HomeStats from "@/components/home/HomeStats";
import AboutCTA from "@/components/about/AboutCTA";

const About = () => {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <AboutHero />
      <AboutIntro />
      <AboutGuru />
      <AboutValues />
      <AboutTimeline />
      <HomeStats title="Making an Impact" />
      <AboutCTA />
      <SiteFooter />
    </div>
  );
};

export default About;
