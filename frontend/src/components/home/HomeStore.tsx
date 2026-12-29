import ProductGrid from "@/components/shop/ProductGrid";
import PillLink from "@/components/site/PillLink";
import SectionTitle from "@/components/site/SectionTitle";
import { useProducts } from "@/hooks/useProducts";

const HomeStore = () => {
  const { products } = useProducts();
  // Still loading, or the server cannot be reached.
  if (products.length === 0) return null;

  return (
    <section className="bg-surface px-5 py-[50px]" id="store">
      <SectionTitle className="uppercase text-foreground/75 md:text-[28px]">Store</SectionTitle>
      <p className="mb-10 mt-3 text-center font-body text-[15px] text-muted-foreground">
        Discover our collection of books and gifts that bring timeless wisdom into your home.
      </p>
      <ProductGrid products={products.slice(0, 8)} />
      <div className="mt-12 text-center">
        <PillLink to="/shop">Explore More Products</PillLink>
      </div>
    </section>
  );
};

export default HomeStore;
