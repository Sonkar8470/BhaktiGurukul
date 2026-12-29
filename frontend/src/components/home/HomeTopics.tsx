import { Link } from "react-router-dom";
import SectionTitle from "@/components/site/SectionTitle";

const rows = [
  ["Bhagavad Gita", "Upanishads", "Meditation", "Moral Values", "Kirtan", "Guru Bhakti", "Pranayama", "Seva", "Vedic Wisdom", "Satsang"],
  ["Mindfulness", "Yoga", "Krishna Lila", "Karma", "Dharma", "Daily Prayer", "Festivals", "Compassion", "Japa", "Sacred Stories"],
];

const HomeTopics = () => (
  <section className="bg-gradient-warm relative overflow-hidden py-[50px]">
    <SectionTitle underline={false}>Explore Devotion, Ethics, and Values</SectionTitle>
    <p className="mx-auto mb-10 mt-4 max-w-[850px] px-5 text-center font-body text-[15px] font-light leading-relaxed text-foreground">
      Explore the teachings through easy-to-understand language, videos and good books. Dive into a rich, engaging and
      meaningful learning experience.
    </p>
    <div className="absolute left-[62px] top-[143px] hidden h-12 w-12 rounded-full bg-saffron/25 lg:block" aria-hidden="true" />
    <div className="relative mx-auto max-w-[1440px] space-y-5 px-5">
      {rows.map((topics, row) => (
        <div key={topics[0]} className="marquee-group overflow-hidden rounded-[10px] bg-card py-[18px] shadow-card">
          <div className={`marquee flex w-max ${row === 1 ? "marquee-reverse" : ""}`}>
            {[false, true].map((copy) => (
              // The second copy only makes the loop seamless.
              <ul key={String(copy)} aria-hidden={copy} className="flex shrink-0 gap-2.5 pr-2.5">
                {topics.map((topic) => (
                  <li key={topic}>
                    <Link
                      to="/teachings"
                      tabIndex={copy ? -1 : undefined}
                      className="flex min-h-11 items-center whitespace-nowrap rounded-[5px] border border-saffron px-6 font-body text-sm text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      {topic}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default HomeTopics;
