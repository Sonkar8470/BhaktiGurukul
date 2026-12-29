import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHero from "@/components/site/PageHero";
import PillLink from "@/components/site/PillLink";
import heroBg from "@/assets/blog-mountain-contemplation.jpg";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero title="Page Not Found" tagline="This path does not lead anywhere yet" image={heroBg}>
          <PillLink to="/">Return Home</PillLink>
        </PageHero>
      </main>
      <SiteFooter />
    </div>
  );
};

export default NotFound;
