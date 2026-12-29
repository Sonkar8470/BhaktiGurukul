import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useAutoCarousel } from "@/hooks/useAutoCarousel";
import templeImg from "@/assets/video-thumb-2.jpg";
import retreatImg from "@/assets/event-retreat.jpg";

const slides = [
  { title: "Bhakti Gurukul", tagline: "Ancient wisdom for the modern age", cta: "Start Learning", to: "/courses" },
  { title: "Teachings & Talks", tagline: "Videos, books and lectures to guide you", cta: "Explore Teachings", to: "/teachings", image: templeImg },
  { title: "Gather Together", tagline: "Satsangs, workshops and retreats", cta: "View Events", to: "/events", image: retreatImg },
];

const arrow =
  "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-white/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full";

const HomeHero = () => {
  const { ref, selected, prev, next, goTo, pauseHandlers } = useAutoCarousel(6000);

  return (
    <section className="relative bg-navy-deep" aria-roledescription="carousel" aria-label="Highlights" {...pauseHandlers}>
      <div ref={ref} className="overflow-hidden">
        <div className="flex">
          {slides.map((slide, i) => {
            const Title = i === 0 ? "h1" : "h2";
            return (
              <div
                key={slide.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}`}
                // Keeps links on off-screen slides out of the tab order.
                {...(i === selected ? {} : { inert: "" })}
                className="relative h-[450px] min-w-0 flex-[0_0_100%] overflow-hidden bg-gradient-to-br from-navy to-navy-deep"
              >
                {slide.image ? (
                  <>
                    <img src={slide.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-navy-deep/75" />
                  </>
                ) : (
                  <div className="bg-lattice absolute inset-0" />
                )}

                <div className="relative mx-auto flex h-full max-w-[620px] flex-col items-center justify-center px-12 text-center">
                  <Title className="font-display text-5xl font-bold uppercase leading-[0.95] text-[#fff3dc] [text-shadow:0_0_28px_hsl(36_100%_60%/0.65)] md:text-6xl lg:text-7xl">
                    {slide.title}
                  </Title>
                  <div className="my-5 flex w-full max-w-[280px] items-center gap-3" aria-hidden="true">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-light" />
                    <span className="h-2.5 w-2.5 rotate-45 bg-gold-light" />
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-light" />
                  </div>
                  <p className="font-display text-xl font-medium italic text-gold-light md:text-2xl">{slide.tagline}</p>
                  <Link
                    to={slide.to}
                    className="mt-6 inline-flex min-h-11 items-center rounded-lg border-2 border-gold-light bg-navy-deep/80 px-5 font-body text-sm font-medium uppercase text-[#fff3dc] transition-colors hover:bg-gold-light hover:text-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button type="button" onClick={prev} aria-label="Previous slide" className={`${arrow} left-0`}>
        <ChevronLeft size={30} />
      </button>
      <button type="button" onClick={next} aria-label="Next slide" className={`${arrow} right-0`}>
        <ChevronRight size={30} />
      </button>
      <div className="absolute inset-x-0 bottom-0 flex justify-center">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === selected}
            className="group flex h-8 w-7 items-center justify-center focus-visible:outline-none"
          >
            <span
              className={`h-2 w-2 rounded-full group-focus-visible:ring-2 group-focus-visible:ring-white ${
                i === selected ? "bg-saffron" : "bg-white/50"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};

export default HomeHero;
