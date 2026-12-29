import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { coursesPublicApi } from "@/api/index";
import { formatInr } from "@/lib/formatInr";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import courseFallback from "@/assets/course-pranayama.jpg";
import gitaImg from "@/assets/course-bhagavad-gita.jpg";
import meditationImg from "@/assets/course-foundations-meditation.jpg";
import lifestyleImg from "@/assets/course-yogic-lifestyle.jpg";
import PillLink from "@/components/site/PillLink";
import SectionTitle from "@/components/site/SectionTitle";

// Shown until courses are published in the admin panel.
const sampleCourses = [
  { id: "meditation", title: "Meditation Mastery", image: meditationImg, duration: "20 days", price: "₹4,999" },
  { id: "gita", title: "Bhagavad Gita Essentials", image: gitaImg, duration: "30 days", price: "₹5,999" },
  { id: "lifestyle", title: "Spiritual Lifestyle Guide", image: lifestyleImg, duration: "20 days", price: "₹3,999" },
];

const HomeCourses = () => {
  const { data } = useQuery({
    queryKey: ["courses", "home"],
    queryFn: () => coursesPublicApi.list({ page: 1, limit: 8 }),
  });

  const courses = data?.items.length
    ? data.items.map((c) => ({
        id: c.id,
        title: c.title,
        image: resolveAssetUrl(c.cover_image_url) ?? courseFallback,
        duration: c.duration,
        price: formatInr(c.price_inr),
      }))
    : sampleCourses;

  return (
    <section className="bg-background px-5 py-[50px]" id="courses">
      <SectionTitle className="uppercase text-foreground/75 md:text-[28px]">Courses</SectionTitle>
      <p className="mb-10 mt-3 text-center font-body text-[15px] text-muted-foreground">
        Discover our collection of courses that bring timeless wisdom to modern learners.
      </p>
      <div className="mx-auto flex max-w-[1380px] flex-wrap justify-center gap-x-[27px] gap-y-10">
        {courses.map((course) => (
          <Link
            key={course.id}
            to="/courses"
            className="group w-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 sm:w-[calc(50%-14px)] lg:w-[calc(25%-21px)]"
          >
            <div className="aspect-square overflow-hidden rounded-2xl bg-muted">
              <img
                src={course.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
            <h3 className="mt-5 font-heading text-xl font-medium leading-tight text-foreground group-hover:text-primary lg:text-[22px]">
              {course.title}
            </h3>
            <p className="mt-2 font-body text-[15px] text-muted-foreground">
              <span className="font-semibold text-foreground">{course.price}</span> · {course.duration}
            </p>
          </Link>
        ))}
      </div>
      <div className="mt-12 text-center">
        <PillLink to="/courses">Explore More Courses</PillLink>
      </div>
    </section>
  );
};

export default HomeCourses;
