import type { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  tagline: string;
  image: string;
  children?: ReactNode;
}

/** Navy banner at the top of every inner page. */
const PageHero = ({ title, tagline, image, children }: PageHeroProps) => (
  <section className="relative overflow-hidden bg-navy-deep">
    <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-br from-navy/85 to-navy-deep/90" />
    <div className="bg-lattice absolute inset-0" />
    <div className="relative mx-auto flex min-h-[300px] max-w-[820px] flex-col items-center justify-center px-5 py-12 text-center lg:min-h-[340px]">
      <h1 className="font-display text-4xl font-bold uppercase leading-none text-[#fff3dc] [text-shadow:0_0_28px_hsl(36_100%_60%/0.65)] md:text-6xl">
        {title}
      </h1>
      <div className="my-5 flex w-full max-w-[280px] items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-light" />
        <span className="h-2.5 w-2.5 rotate-45 bg-gold-light" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-light" />
      </div>
      <p className="font-display text-xl font-medium italic text-gold-light md:text-2xl">{tagline}</p>
      {children && <div className="mt-7 flex w-full justify-center">{children}</div>}
    </div>
  </section>
);

export default PageHero;
