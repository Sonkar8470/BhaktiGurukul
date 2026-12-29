import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDays, MapPin } from "lucide-react";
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
      <main className="container mx-auto px-4 md:px-6 py-10 md:py-14 space-y-8">
        <section className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-heading font-bold">Upcoming Events</h1>
          <p className="text-muted-foreground font-body">
            Join satsangs, workshops, and spiritual gatherings.
          </p>
        </section>

        {isError && (
          <p className="text-sm text-muted-foreground font-body">Could not load events.</p>
        )}
        {isPending && (
          <p className="text-sm text-muted-foreground font-body">Loading events…</p>
        )}

        {!isPending && (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {events.map((event) => {
              const when = new Date(event.start_date).toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              });
              const img = resolveAssetUrl(event.cover_image_url);
              return (
                <article key={event.id} className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
                  {img ? (
                    <div className="h-44 overflow-hidden">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  ) : null}
                  <div className="p-5 space-y-3 flex-1 flex flex-col">
                    <Badge variant="outline" className="text-xs w-fit">{event.event_type}</Badge>
                    <h2 className="text-xl font-heading font-semibold">{event.title}</h2>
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
                      <Button asChild className="w-full mt-2">
                        <a href={event.registration_link} target="_blank" rel="noreferrer">
                          Register
                        </a>
                      </Button>
                    ) : (
                      <Button className="w-full mt-2" type="button" variant="secondary" disabled>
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
          <p className="text-muted-foreground font-body text-sm">No published events yet. Check back soon.</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
};

export default Events;
