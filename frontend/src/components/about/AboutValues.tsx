import { Flower2, BookOpen, Sparkles, Leaf } from "lucide-react";
import SectionTitle from "@/components/site/SectionTitle";

const values = [
  {
    icon: Flower2,
    title: "Devotion",
    description: "Dedication forms the unshakable foundation for lifelong spiritual growth and inner peace.",
  },
  {
    icon: BookOpen,
    title: "Discipline",
    description: "A harmonious practice of consistency to strengthen mind, body, and spirit each day.",
  },
  {
    icon: Sparkles,
    title: "Wisdom",
    description: "Integrating truthful knowledge and active awareness to illuminate your path forward.",
  },
  {
    icon: Leaf,
    title: "Simplicity",
    description: "Embracing the beauty of clarity, removing excess to uncover what truly matters.",
  },
];

const AboutValues = () => (
  <section className="bg-background">
    <SectionTitle className="px-5">Our Core Values</SectionTitle>
    <div className="bg-stripes mt-6">
      <div className="mx-auto grid max-w-[1320px] gap-6 px-5 py-[30px] sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ icon: Icon, title, description }) => (
          <div key={title} className="rounded-[10px] bg-card p-[26px] text-center shadow-card">
            <span className="mx-auto flex h-[45px] w-[43px] items-center justify-center rounded-[5px] bg-saffron/15 text-gold">
              <Icon size={26} aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-heading text-lg font-medium text-foreground/85">{title}</h3>
            <p className="mt-3 font-body text-[13px] leading-relaxed text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutValues;
