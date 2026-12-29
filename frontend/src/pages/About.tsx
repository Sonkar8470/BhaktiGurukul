import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutGuru from "@/components/about/AboutGuru";
import AboutValues from "@/components/about/AboutValues";
import AboutTimeline from "@/components/about/AboutTimeline";
import AboutImpact from "@/components/about/AboutImpact";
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
      <AboutImpact />
      <AboutCTA />
      <SiteFooter />
    </div>
  );
};

export default About;
