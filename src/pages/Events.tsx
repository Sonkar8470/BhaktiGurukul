import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDays, MapPin } from "lucide-react";

const events = [
  {
    id: "1",
    title: "Full Moon Satsang",
    date: "May 18, 2026",
    location: "Vrindavan Ashram",
    type: "In Person",
  },
  {
    id: "2",
    title: "Meditation & Breath Workshop",
    date: "June 2, 2026",
    location: "Online (Zoom)",
    type: "Online",
  },
  {
    id: "3",
    title: "Bhagavad Gita Study Circle",
    date: "June 15, 2026",
    location: "Mumbai Center",
    type: "In Person",
  },
];

const Events = () => {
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

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {events.map((event) => (
            <article key={event.id} className="bg-card border border-border rounded-xl p-5 space-y-3">
              <Badge variant="outline" className="text-xs">{event.type}</Badge>
              <h2 className="text-xl font-heading font-semibold">{event.title}</h2>
              <div className="space-y-1.5 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4" /> {event.date}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> {event.location}
                </p>
              </div>
              <Button className="w-full mt-2">Register</Button>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Events;
