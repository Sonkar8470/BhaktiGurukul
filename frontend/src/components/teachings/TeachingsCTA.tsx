import CallToAction from "@/components/site/CallToAction";

const TeachingsCTA = () => (
  <CallToAction
    title="Ready to Go Deeper?"
    text="Follow a guided course, or join us in person at a satsang or workshop."
    links={[
      { label: "Join Our Courses", to: "/courses" },
      { label: "See Events", to: "/events" },
    ]}
  />
);

export default TeachingsCTA;
