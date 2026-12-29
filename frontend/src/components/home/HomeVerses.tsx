import lotusImg from "@/assets/blog-karma-lotus.jpg";
import lampImg from "@/assets/video-thumb-2.jpg";
import krishnaImg from "@/assets/gita-series-cover.jpg";

const verses = [
  {
    text: "You have a right to your actions alone, never to their fruits. Do not let the fruits be your motive, nor be attached to inaction.",
    source: "Chapter 2, Verse 47",
    theme: "On selfless action",
    image: krishnaImg,
  },
  {
    text: "Lift yourself by your own self; do not let yourself sink. For the self alone is one's friend, and the self alone one's enemy.",
    source: "Chapter 6, Verse 5",
    theme: "On self-mastery",
    image: lotusImg,
  },
  {
    text: "Whoever offers Me with devotion a leaf, a flower, a fruit or water, I accept that loving gift from the pure of heart.",
    source: "Chapter 9, Verse 26",
    theme: "On devotion",
    image: lampImg,
  },
];

const HomeVerses = () => (
  <section className="px-5 py-[60px]">
    <div className="mx-auto grid max-w-[1400px] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
      <div className="bg-background py-2.5 lg:pr-4">
        <h2 className="font-heading text-[28px] font-semibold uppercase tracking-wide text-gold md:text-[32px]">
          Words to Live By
        </h2>
        <p className="mt-4 font-body font-light leading-relaxed text-foreground">
          Verses from the Bhagavad Gita that guide our teaching, and that students return to again and again.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {verses.map((verse) => (
          <figure key={verse.source} className="flex flex-col rounded-[10px] bg-card p-5 shadow-card">
            <blockquote className="flex-1 border-l-2 border-saffron/60 px-3 py-2.5 font-body text-[15px] italic leading-relaxed text-muted-foreground lg:min-h-[180px]">
              “{verse.text}”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-4 border-t border-border pt-6">
              <img
                src={verse.image}
                alt=""
                loading="lazy"
                className="h-[68px] w-[68px] shrink-0 rounded-full border-[3px] border-saffron/25 object-cover"
              />
              <span className="font-body">
                <span className="block text-sm font-semibold text-primary">{verse.source}</span>
                <span className="block text-xs text-muted-foreground">{verse.theme}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default HomeVerses;
