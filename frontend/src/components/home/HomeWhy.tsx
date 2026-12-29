import { BookOpen, HandHeart, Sprout, Trophy } from "lucide-react";
import PillLink from "@/components/site/PillLink";
import SectionTitle from "@/components/site/SectionTitle";

const reasons = [
  { icon: BookOpen, text: "Education that goes beyond traditional textbooks and tests" },
  { icon: HandHeart, text: "Devotion and values woven into modern ways of learning" },
  { icon: Trophy, text: "Building character, knowledge and confidence together" },
  { icon: Sprout, text: "Guidance that keeps you growing at every stage of life" },
];

const HomeWhy = () => (
  <section className="bg-surface px-5 py-[50px]">
    <SectionTitle className="text-foreground/75">Why Choose Bhakti Gurukul?</SectionTitle>
    <div className="relative mx-auto mt-5 max-w-[843px]">
      <div className="absolute -right-4 -top-5 h-[78px] w-[78px] rounded-full bg-saffron/15" aria-hidden="true" />
      <div className="absolute -bottom-2 -left-3 h-[58px] w-[58px] rounded-full bg-[#ffd84d]/20" aria-hidden="true" />
      <div className="rounded-xl border border-border bg-card px-5 py-[30px] text-center">
        <h3 className="font-heading text-[19px] font-medium text-gold">Discover the Difference</h3>
        <ul className="mx-auto my-5 max-w-[673px] space-y-5 text-left">
          {reasons.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex min-h-[61px] items-center gap-5 rounded-[10px] bg-saffron/[0.04] p-2.5 font-body text-sm text-foreground/80"
            >
              <span className="flex h-[41px] w-[43px] shrink-0 items-center justify-center rounded-[5px] bg-saffron/15 text-gold">
                <Icon size={24} aria-hidden="true" />
              </span>
              {text}
            </li>
          ))}
        </ul>
        <PillLink to="/courses" className="px-9">
          Start Learning Today
        </PillLink>
      </div>
    </div>
  </section>
);

export default HomeWhy;
