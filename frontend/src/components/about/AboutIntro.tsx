import SectionTitle from "@/components/site/SectionTitle";

const AboutIntro = () => (
  <section className="relative overflow-hidden bg-background px-5 py-[50px]">
    <div className="absolute -left-[100px] -top-[100px] h-[200px] w-[200px] rounded-full bg-saffron/10" aria-hidden="true" />
    <div className="relative">
      <SectionTitle>Wisdom for Modern Life</SectionTitle>
      <p className="mx-auto mt-5 max-w-[850px] text-center font-body text-[15px] font-light leading-relaxed text-muted-foreground">
        At Bhakti Gurukul, we guide seekers on a path of inner peace and self-realization. Our mission is to inspire and
        support your spiritual growth, blending ancient wisdom with practical insights for today&apos;s world.
      </p>
    </div>
  </section>
);

export default AboutIntro;
