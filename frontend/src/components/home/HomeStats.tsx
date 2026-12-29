import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { BookOpen, CalendarDays, Users } from "lucide-react";
import SectionTitle from "@/components/site/SectionTitle";

// Also used on the About page.
const stats = [
  { icon: Users, title: "Dedicated Students", value: 10000, note: "and growing every day" },
  { icon: CalendarDays, title: "Transformative Events", value: 500, note: "bringing people together" },
  { icon: BookOpen, title: "Online Courses", value: 100, note: "to learn at your own pace" },
];

const Counter = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, { duration: 1.6, onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString("en-IN")}+
    </span>
  );
};

const HomeStats = ({ title = "Our Journey So Far" }: { title?: string }) => (
  <section className="bg-background px-5 py-[50px]">
    <SectionTitle underline={false} className="font-semibold">{title}</SectionTitle>
    <p className="mx-auto mb-10 mt-4 max-w-[830px] text-center font-body text-sm font-light leading-relaxed text-muted-foreground">
      What began as a modest wish to share the teachings has grown into a community of seekers. Together we are creating a
      kinder, more thoughtful society for the future.
    </p>
    <div className="mx-auto grid max-w-[1200px] gap-5 md:grid-cols-3 lg:gap-[50px]">
      {stats.map(({ icon: Icon, title: label, value, note }) => (
        <div
          key={label}
          className="relative overflow-hidden rounded-[10px] border border-b-4 border-saffron/35 bg-card px-5 py-7 text-center"
        >
          <div className="absolute -right-10 -top-10 h-[110px] w-[110px] rounded-full bg-saffron/10" aria-hidden="true" />
          <h3 className="relative font-heading text-lg font-medium text-gold">{label}</h3>
          <div className="mx-auto my-4 flex h-[50px] w-[50px] items-center justify-center rounded-full bg-gradient-to-b from-[#ffc42e] to-[#ff8800] text-white">
            <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <p className="font-heading text-[28px] font-medium leading-tight text-gold">
            <Counter value={value} />
          </p>
          <p className="mt-1 font-body text-[15px] text-foreground/80">{note}</p>
        </div>
      ))}
    </div>
  </section>
);

export default HomeStats;
