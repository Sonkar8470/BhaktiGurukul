import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface PillLinkProps {
  to: string;
  children: string;
  className?: string;
}

const PillLink = ({ to, children, className }: PillLinkProps) => (
  <Link
    to={to}
    className={cn(
      "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-secondary px-6 py-2 font-body text-[15px] text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className,
    )}
  >
    {children}
    <ArrowRight size={17} aria-hidden="true" />
  </Link>
);

export default PillLink;
