import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { blogsPublicApi, eventsPublicApi } from "@/api/index";
import { useAutoCarousel } from "@/hooks/useAutoCarousel";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import blogFallback from "@/assets/blog-karma-lotus.jpg";
import communityImg from "@/assets/blog-community-meditation.jpg";
import eventFallback from "@/assets/event-bliss.jpg";

// Shown until events or blog posts are published in the admin panel.
const samples = [
  { id: "events", title: "Satsangs, workshops and gatherings", text: "See what is coming up", image: eventFallback, to: "/events" },
  { id: "community", title: "Practising together as a community", text: "Read about our mission", image: communityImg, to: "/about" },
  { id: "blog", title: "Insights for your spiritual journey", text: "Read the blog", image: blogFallback, to: "/blog" },
];

const arrow =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-saffron bg-card text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const HomeLatest = () => {
  const { ref, selected, prev, next, pauseHandlers } = useAutoCarousel(5500);
  const events = useQuery({
    queryKey: ["events", "home"],
    queryFn: () => eventsPublicApi.list({ page: 1, limit: 3 }),
  });
  const blogs = useQuery({
    queryKey: ["blogs", "home"],
    queryFn: () => blogsPublicApi.list({ page: 1, limit: 3 }),
  });

  const published = [
    ...(events.data?.items ?? []).map((e) => ({
      id: e.id,
      title: e.title,
      text: [new Date(e.start_date).toLocaleDateString(undefined, { dateStyle: "medium" }), e.location]
        .filter(Boolean)
        .join(" · "),
      image: resolveAssetUrl(e.cover_image_url) ?? eventFallback,
      to: "/events",
    })),
    ...(blogs.data?.items ?? []).map((b) => ({
      id: b.id,
      title: b.title,
      text: b.excerpt ?? b.category,
      image: resolveAssetUrl(b.cover_image_url) ?? blogFallback,
      to: `/blog/${b.slug}`,
    })),
  ];
  const items = published.length ? published : samples;

  return (
    <section className="px-3 pt-[50px]" aria-roledescription="carousel" aria-label="Latest news" {...pauseHandlers}>
      <h2 className="mx-auto w-fit bg-gradient-to-r from-[#444] to-[#e66b00] bg-clip-text text-center font-heading text-[32px] font-bold uppercase leading-tight text-transparent dark:from-white dark:to-[#ff9d2e] md:text-5xl">
        Latest at Gurukul
      </h2>
      <div className="mx-auto mt-3 h-1 w-[98px] bg-gradient-to-r from-[#444] to-[#e66b00] dark:from-white" />

      <div className="mx-auto mt-10 flex max-w-[1010px] flex-wrap items-center justify-center gap-3 md:flex-nowrap">
        <button type="button" onClick={prev} aria-label="Previous story" className={`${arrow} order-2 md:order-1`}>
          <ChevronLeft size={22} />
        </button>
        <div ref={ref} className="order-1 w-full min-w-0 overflow-hidden rounded-[5px] md:order-2">
          <div className="flex">
            {items.map((item, i) => (
              <div key={item.id} className="min-w-0 flex-[0_0_100%] px-1" {...(i === selected ? {} : { inert: "" })}>
                <Link
                  to={item.to}
                  className="block h-full rounded-[5px] border border-saffron bg-card p-2.5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <img src={item.image} alt="" loading="lazy" className="h-52 w-full object-cover md:h-[300px]" />
                  <h3 className="mt-4 font-heading text-[15px] font-medium text-foreground">{item.title}</h3>
                  <p className="mb-3 mt-1.5 line-clamp-2 font-body text-[15px] text-muted-foreground">{item.text}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <button type="button" onClick={next} aria-label="Next story" className={`${arrow} order-3`}>
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
};

export default HomeLatest;
