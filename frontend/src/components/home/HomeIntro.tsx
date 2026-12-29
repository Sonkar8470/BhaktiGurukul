import { BookText, Heart, PersonStanding } from "lucide-react";
import { useAutoCarousel } from "@/hooks/useAutoCarousel";
import teacherImg from "@/assets/video-teaching.jpg";
import communityImg from "@/assets/community-impact.jpg";
import gitaImg from "@/assets/course-gita.jpg";
import PillLink from "@/components/site/PillLink";

const images = [
  { src: teacherImg, alt: "A teacher speaking to students outdoors" },
  { src: communityImg, alt: "Members of the community gathered together" },
  { src: gitaImg, alt: "An open scripture beside a lamp and marigolds" },
];

const points = [
  { icon: PersonStanding, text: "Make learning joyful with interactive methods" },
  { icon: BookText, text: "Share authentic teachings from the scriptures" },
  { icon: Heart, text: "Build strong values for everyday life" },
];

const HomeIntro = () => {
  const { ref, pauseHandlers } = useAutoCarousel(4500);

  return (
    <section className="relative overflow-hidden bg-background py-12 lg:py-[60px]">
      <div className="absolute -left-[100px] -top-[100px] h-[200px] w-[200px] rounded-full bg-saffron/10" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1440px] items-stretch gap-6 px-5 lg:grid-cols-2">
        <div ref={ref} className="overflow-hidden rounded-xl" {...pauseHandlers}>
          <div className="flex h-full">
            {images.map((image) => (
              <div key={image.src} className="relative h-64 min-w-0 flex-[0_0_100%] sm:h-80 lg:h-full lg:min-h-[400px]">
                <img src={image.src} alt={image.alt} className="absolute inset-0 h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-card p-6 shadow-soft">
          <h2 className="font-heading text-[22px] text-foreground/80">What is Bhakti Gurukul?</h2>
          <p className="mt-2 font-body text-[15px] font-light leading-relaxed text-muted-foreground">
            Bhakti Gurukul is a place to learn that brings the timeless wisdom of the Vedic tradition together with
            modern teaching, guiding every student towards devotion, inner peace and good character.
          </p>
          <p className="mt-4 font-body text-[15px] text-muted-foreground">Our program is carefully designed to:</p>
          <ul className="mb-6 mt-4 space-y-5">
            {points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 font-body text-[15px] text-foreground/80">
                <span className="flex h-[38px] w-9 shrink-0 items-center justify-center rounded bg-secondary text-gold">
                  <Icon size={18} aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <PillLink to="/about">About Our Gurukul</PillLink>
        </div>
      </div>
    </section>
  );
};

export default HomeIntro;
