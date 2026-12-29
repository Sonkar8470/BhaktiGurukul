import { ShoppingCart } from "lucide-react";
import ProductImage from "@/components/shop/ProductImage";
import { useCart } from "@/hooks/useCart";
import { formatInr } from "@/lib/formatInr";
import type { Product } from "@/lib/products";

const ProductGrid = ({ products }: { products: Product[] }) => {
  const { add } = useCart();

  return (
    <ul className="mx-auto grid max-w-[1380px] grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-[27px] lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.id} className="group flex flex-col">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
            <ProductImage
              src={product.image}
              className="h-full w-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
            {product.oldPrice && (
              <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 font-body text-xs font-medium text-primary-foreground">
                Sale
              </span>
            )}
          </div>
          <h3 className="mt-4 font-heading text-base font-medium leading-tight text-foreground sm:text-xl lg:text-[22px]">
            {product.title}
          </h3>
          <p className="mt-1.5 font-body text-[13px] text-muted-foreground sm:text-sm">{product.description}</p>
          <p className="mb-4 mt-2 font-body text-[15px]">
            {product.oldPrice && (
              <>
                <span className="sr-only">Original price </span>
                <s className="mr-2 text-muted-foreground">{formatInr(String(product.oldPrice))}</s>
                <span className="sr-only">Sale price </span>
              </>
            )}
            <span className="font-semibold text-foreground">{formatInr(String(product.price))}</span>
          </p>
          <button
            type="button"
            onClick={() => add(product.id)}
            disabled={product.isSample}
            aria-label={product.isSample ? `${product.title}, coming soon` : `Add ${product.title} to cart`}
            className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-secondary px-4 font-body text-sm text-primary transition-colors enabled:hover:bg-primary enabled:hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-6 sm:text-[15px]"
          >
            {product.isSample ? (
              "Coming Soon"
            ) : (
              <>
                Add to Cart <ShoppingCart size={17} aria-hidden="true" />
              </>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default ProductGrid;
