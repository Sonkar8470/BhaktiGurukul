import { cn } from "@/lib/utils";

interface SectionTitleProps {
  children: string;
  className?: string;
  underline?: boolean;
}

const SectionTitle = ({ children, className, underline = true }: SectionTitleProps) => (
  <div className="text-center">
    <h2 className={cn("font-heading text-2xl font-medium leading-snug text-gold md:text-[26px]", className)}>
      {children}
    </h2>
    {underline && <div className="mx-auto mt-3 h-0.5 w-[70px] bg-saffron" />}
  </div>
);

export default SectionTitle;
