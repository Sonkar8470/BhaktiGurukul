import SectionTitle from "@/components/site/SectionTitle";

const milestones = [
  { year: "2001", title: "The Beginning", desc: "Dedicated years to exploring spiritual traditions and commenced teaching." },
  { year: "2010", title: "Spiritual Awakening", desc: "Deepened Vedic philosophy, meditation practices, and community outreach." },
  { year: "2015", title: "Expanding Our Mission", desc: "Established retreat centres connecting thousands of seekers worldwide." },
  { year: "2020", title: "Online Platform Launched", desc: "Brought timeless wisdom online, reaching students across every continent." },
];

const AboutTimeline = () => (
  <section className="bg-surface px-5 py-[50px]">
    <SectionTitle className="text-foreground/75">Our Journey</SectionTitle>
    <ol className="relative mx-auto mt-10 grid max-w-[1200px] gap-6 pl-8 md:grid-cols-4 md:pl-0 md:pt-10">
      <div
        className="absolute bottom-0 left-[9px] top-0 w-0.5 bg-saffron/40 md:bottom-auto md:left-0 md:right-0 md:top-[9px] md:h-0.5 md:w-auto"
        aria-hidden="true"
      />
      {milestones.map((m) => (
        <li
          key={m.year}
          className="relative rounded-[10px] border border-b-4 border-saffron/35 bg-card p-5 text-left md:text-center"
        >
          <span
            className="absolute -left-8 top-7 h-5 w-5 rounded-full border-4 border-surface bg-saffron md:-top-10 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          <span className="font-heading text-[26px] font-medium leading-tight text-gold">{m.year}</span>
          <h3 className="mt-1 font-heading text-base font-medium text-foreground/85">{m.title}</h3>
          <p className="mt-2 font-body text-[13px] leading-relaxed text-muted-foreground">{m.desc}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default AboutTimeline;
