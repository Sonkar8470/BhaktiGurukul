import CallToAction from "@/components/site/CallToAction";

const CoursesCTA = () => (
  <CallToAction
    title="Not Sure Where to Begin?"
    text="Tell us what you would like to learn and we will help you find the right course, or start with our teachings."
    links={[
      { label: "Ask Us", to: "/contact" },
      { label: "Browse Teachings", to: "/teachings" },
    ]}
  />
);

export default CoursesCTA;
