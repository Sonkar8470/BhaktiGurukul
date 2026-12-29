import CallToAction from "@/components/site/CallToAction";

const AboutCTA = () => (
  <CallToAction
    title="Start Your Journey Today"
    text="Join our community and transform your life through spirituality and wisdom."
    links={[
      { label: "Explore Courses", to: "/courses" },
      { label: "Contact Us", to: "/contact" },
    ]}
  />
);

export default AboutCTA;
