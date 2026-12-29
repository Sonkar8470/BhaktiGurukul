import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

/** The product photo, or a plain icon when none was uploaded. */
const ProductImage = ({ src, className }: { src: string | null; className?: string }) =>
  src ? (
    <img src={src} alt="" loading="lazy" className={cn("object-cover", className)} />
  ) : (
    <div className={cn("flex items-center justify-center bg-secondary text-primary/40", className)}>
      <ShoppingBag className="h-1/3 w-1/3" aria-hidden="true" />
    </div>
  );

export default ProductImage;
