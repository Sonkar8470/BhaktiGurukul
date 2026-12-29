import { Link, useSearchParams } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProductGrid from "@/components/shop/ProductGrid";
import CallToAction from "@/components/site/CallToAction";
import PageHero from "@/components/site/PageHero";
import SectionTitle from "@/components/site/SectionTitle";
import { useProducts } from "@/hooks/useProducts";
import heroBg from "@/assets/course-foundations-meditation.jpg";

const Shop = () => {
  const [searchParams] = useSearchParams();
  const { products, categories, isPending, isError, refetch } = useProducts();
  const active = categories.find((c) => c === searchParams.get("category"));
  const shown = active ? products.filter((p) => p.category === active) : products;

  const tabs = [{ label: "All", to: "/shop", isActive: !active }].concat(
    categories.map((c) => ({
      label: c,
      to: `/shop?category=${encodeURIComponent(c)}`,
      isActive: c === active,
    })),
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PageHero title="Our Store" tagline="Books and gifts for your spiritual journey" image={heroBg} />
        <section className="px-5 py-[50px]">
          <nav aria-label="Product categories" className="mb-10 flex flex-wrap justify-center gap-2">
            {tabs.map((tab) => (
              <Link
                key={tab.to}
                to={tab.to}
                aria-current={tab.isActive ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-[5px] border px-5 font-body text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  tab.isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-saffron bg-card text-primary hover:bg-secondary"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
          <SectionTitle>{active ?? "All Products"}</SectionTitle>
          <div className="mt-8">
            {isPending ? (
              <p className="py-12 text-center font-body text-muted-foreground">Loading products…</p>
            ) : isError ? (
              <div className="py-12 text-center font-body text-muted-foreground">
                <p>The shop could not be loaded.</p>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="mt-2 min-h-11 px-4 font-medium text-primary hover:underline"
                >
                  Try again
                </button>
              </div>
            ) : (
              <ProductGrid products={shown} />
            )}
          </div>
        </section>
        <CallToAction
          title="Ordering for a Group or School?"
          text="Write to us for larger orders or help choosing the right books."
          links={[{ label: "Contact Us", to: "/contact" }]}
        />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Shop;
