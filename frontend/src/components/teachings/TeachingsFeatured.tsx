import { ArrowRight } from "lucide-react";
import type { TeachingDto } from "@/api/types/models";
import SectionTitle from "@/components/site/SectionTitle";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import featuredImg from "@/assets/featured-teaching.jpg";

/** The first teaching with `is_featured` set. Hidden when there is none with a link to open. */
const TeachingsFeatured = ({ teachings }: { teachings: TeachingDto[] }) => {
  const teaching = teachings.find((t) => t.is_featured && t.resource_url);
  if (!teaching?.resource_url) return null;

  return (
    <section className="bg-grid px-5 py-[50px]">
      <SectionTitle>Featured Teaching</SectionTitle>
      <a
        href={teaching.resource_url}
        target="_blank"
        rel="noreferrer"
        className="mx-auto mt-8 block max-w-[900px] rounded-[5px] border border-saffron bg-card p-2.5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <img
          src={resolveAssetUrl(teaching.thumbnail_url) ?? featuredImg}
          alt=""
          loading="lazy"
          className="h-56 w-full object-cover md:h-[340px]"
        />
        <h3 className="mt-5 font-heading text-lg font-medium text-foreground">{teaching.title}</h3>
        {teaching.description && (
          <p className="mx-auto mt-1.5 line-clamp-2 max-w-[640px] font-body text-[15px] text-muted-foreground">
            {teaching.description}
          </p>
        )}
        <span className="mb-3 mt-4 inline-flex items-center gap-2 font-body text-[15px] text-primary">
          Open Teaching <ArrowRight size={17} aria-hidden="true" />
        </span>
      </a>
    </section>
  );
};

export default TeachingsFeatured;
