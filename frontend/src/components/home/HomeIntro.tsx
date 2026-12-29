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
  { icon: PersonStanding, text: "Practise yoga, breathing and meditation step by step" },
  { icon: BookText, text: "Read the Bhagavad Gita and Upanishads with a teacher" },
  { icon: Heart, text: "Bring prayer and seva into your daily routine" },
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
          <h2 className="font-heading text-[22px] text-foreground/80">Welcome to Bhakti Gurukul</h2>
          <p className="mt-2 font-body text-[15px] font-light leading-relaxed text-muted-foreground">
            In a traditional gurukul, students learned by living close to their teacher. We keep that spirit alive for people with homes, jobs and schools to go to, through scripture study, prayer and good company.
          </p>
          <p className="mt-4 font-body text-[15px] text-muted-foreground">When you join us, you will:</p>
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
