import { BookOpen, Flower2, HeartHandshake } from "lucide-react";
import guruImg from "@/assets/guru-portrait.jpg";
import PillLink from "@/components/site/PillLink";

const teachings = [
  { icon: Flower2, text: "Teachings on Mindfulness & Meditation" },
  { icon: BookOpen, text: "Bhagavad Gita & Philosophy" },
  { icon: HeartHandshake, text: "Living with Compassion" },
];

const AboutGuru = () => (
  <section className="bg-background px-5 pb-[60px]">
    <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-2">
      <img
        src={guruImg}
        alt="Vrajesh Das seated outdoors in saffron robes"
        className="h-[380px] w-full rounded-xl object-cover object-top lg:h-full lg:min-h-[460px]"
      />
      <div className="flex flex-col justify-center rounded-xl bg-card p-6 shadow-soft lg:p-10">
        <h2 className="font-heading text-[22px] text-foreground/80">Meet Our Teacher</h2>
        <p className="mt-2 font-heading text-2xl font-medium text-gold">Vrajesh Das</p>
        <p className="font-body text-sm text-muted-foreground">Spiritual Guide &amp; Mentor</p>
        <p className="mt-4 font-body text-[15px] font-light leading-relaxed text-muted-foreground">
          With over 20 years of teaching experience, Vrajesh Das has dedicated his life to sharing the timeless wisdom of
          the Vedic tradition. His approach blends classical philosophy with contemporary understanding, making ancient
          knowledge accessible to modern seekers.
        </p>
        <ul className="my-6 space-y-5">
          {teachings.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 font-body text-[15px] text-foreground/80">
              <span className="flex h-[38px] w-9 shrink-0 items-center justify-center rounded bg-secondary text-gold">
                <Icon size={18} aria-hidden="true" />
              </span>
              {text}
            </li>
          ))}
        </ul>
        <PillLink to="/teachings" className="self-start">
          Explore Teachings
        </PillLink>
      </div>
    </div>
  </section>
);

export default AboutGuru;
