import PillLink from "./PillLink";
import SectionTitle from "./SectionTitle";

interface CallToActionProps {
  title: string;
  text: string;
  links: { label: string; to: string }[];
}

const CallToAction = ({ title, text, links }: CallToActionProps) => (
  <section className="bg-gradient-warm relative overflow-hidden px-5 py-[50px] text-center">
    <div className="absolute -left-16 -top-16 h-[160px] w-[160px] rounded-full bg-saffron/15" aria-hidden="true" />
    <div className="absolute -bottom-14 right-[8%] h-[110px] w-[110px] rounded-full bg-saffron/15" aria-hidden="true" />
    <div className="relative">
      <SectionTitle>{title}</SectionTitle>
      <p className="mx-auto mb-7 mt-4 max-w-[640px] font-body text-[15px] font-light leading-relaxed text-foreground">
        {text}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {links.map((link) => (
          <PillLink key={link.to} to={link.to} className="bg-card">
            {link.label}
          </PillLink>
        ))}
      </div>
    </div>
  </section>
);

export default CallToAction;
