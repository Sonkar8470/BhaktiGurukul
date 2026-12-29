import { BookOpenText, CalendarHeart, GraduationCap } from "lucide-react";
import PillLink from "@/components/site/PillLink";
import SectionTitle from "@/components/site/SectionTitle";

const programs = [
  {
    icon: GraduationCap,
    title: "Courses",
    text: "Follow a subject from the first lesson to the last, at home and in your own time.",
    cta: "View Courses",
    to: "/courses",
  },
  {
    icon: BookOpenText,
    title: "Teachings",
    text: "Talks, videos and books on the scriptures, explained in simple words.",
    cta: "Start Exploring",
    to: "/teachings",
  },
  {
    icon: CalendarHeart,
    title: "Events",
    text: "Sing, meditate and ask your questions at our satsangs, workshops and retreats.",
    cta: "See Events",
    to: "/events",
  },
];

const HomePrograms = () => (
  <section className="bg-background pt-4">
    <div className="px-5 text-center">
      <SectionTitle>Three Ways to Begin</SectionTitle>
      <p className="mt-3 font-heading text-lg font-medium text-foreground md:text-xl">
        Study, listen or join us in person
      </p>
      <p className="mx-auto mb-6 mt-3 max-w-[910px] font-body text-sm font-light leading-relaxed text-muted-foreground">
        Some people like a full course. Others prefer one short talk, or an evening of kirtan with friends. Choose what suits your day.
      </p>
    </div>
    <div className="bg-stripes">
      <div className="mx-auto grid max-w-[1320px] gap-6 px-5 py-[30px] md:grid-cols-3 lg:gap-20 xl:gap-[108px]">
        {programs.map(({ icon: Icon, title, text, cta, to }) => (
          <div key={title} className="flex flex-col items-center rounded-[10px] bg-card p-[26px] text-center shadow-card">
            <span className="flex h-[45px] w-[43px] items-center justify-center rounded-[5px] bg-saffron/15 text-gold">
              <Icon size={26} aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-heading text-lg font-medium leading-snug text-foreground/85">{title}</h3>
            <p className="mb-8 mt-4 font-body text-[13px] leading-relaxed text-muted-foreground">{text}</p>
            <PillLink to={to} className="mt-auto w-full max-w-[210px]">
              {cta}
            </PillLink>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HomePrograms;
