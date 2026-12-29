import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDays, MapPin } from "lucide-react";
import CallToAction from "@/components/site/CallToAction";
import PageHero from "@/components/site/PageHero";
import SectionTitle from "@/components/site/SectionTitle";
import heroBg from "@/assets/event-retreat.jpg";
import { eventsPublicApi } from "@/api/index";
import { useQuery } from "@tanstack/react-query";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";

const Events = () => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["events", "public"],
    queryFn: () => eventsPublicApi.list({ page: 1, limit: 80 }),
  });

  const events = data?.items ?? [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <PageHero title="Our Events" tagline="Satsangs, workshops and spiritual gatherings" image={heroBg} />
      <main className="mx-auto max-w-[1320px] px-5 py-[50px]">
        <SectionTitle>Upcoming Events</SectionTitle>

        {isError && (
          <p className="py-10 text-center text-[15px] text-muted-foreground font-body">Could not load events.</p>
        )}
        {isPending && (
          <p className="py-10 text-center text-[15px] text-muted-foreground font-body">Loading events…</p>
        )}

        {!isPending && (
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {events.map((event) => {
              const when = new Date(event.start_date).toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              });
              const img = resolveAssetUrl(event.cover_image_url);
              return (
                <article key={event.id} className="overflow-hidden rounded-[10px] border border-b-4 border-saffron/35 bg-card flex flex-col">
                  {img ? (
                    <div className="h-44 overflow-hidden">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  ) : null}
                  <div className="p-5 space-y-3 flex-1 flex flex-col">
                    <Badge variant="outline" className="text-xs w-fit">{event.event_type}</Badge>
                    <h3 className="text-lg font-heading font-medium text-gold">{event.title}</h3>
                    <p className="text-sm font-body text-foreground/80 whitespace-pre-line">{event.description}</p>
                    <div className="space-y-1.5 text-sm text-muted-foreground flex-1">
                      <p className="flex items-center gap-2">
                        <CalendarDays className="w-4 h-4 shrink-0" /> {when}
                      </p>
                      {event.location && (
                        <p className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 shrink-0" /> {event.location}
                        </p>
                      )}
                    </div>
                    {event.registration_link ? (
                      <Button asChild className="mt-2 h-11 w-full rounded-full">
                        <a href={event.registration_link} target="_blank" rel="noreferrer">
                          Register
                        </a>
                      </Button>
                    ) : (
                      <Button className="mt-2 h-11 w-full rounded-full" type="button" variant="secondary" disabled>
                        Details coming soon
                      </Button>
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {!isPending && !isError && events.length === 0 && (
          <p className="py-10 text-center font-body text-[15px] text-muted-foreground">No published events yet. Check back soon.</p>
        )}
      </main>
      <CallToAction
        title="Would You Like to Host or Join Us?"
        text="Write to us about upcoming gatherings, group visits or volunteering."
        links={[{ label: "Contact Us", to: "/contact" }]}
      />
      <SiteFooter />
    </div>
  );
};

export default Events;
