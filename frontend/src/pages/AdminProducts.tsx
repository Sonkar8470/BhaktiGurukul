import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Pencil, Plus, Search, ShoppingBag, Trash2 } from "lucide-react";
import { productsAdminApi } from "@/api/index";
import type { ApiError, ProductDto } from "@/api/index";
import AdminLayout from "@/components/admin/AdminLayout";
import { selectClass } from "@/components/admin/FormField";
import ProductFormDialog from "@/components/admin/ProductFormDialog";
import ProductImage from "@/components/shop/ProductImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { formatInr } from "@/lib/formatInr";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import { siteUrl } from "@/lib/siteUrl";

const STATUS_LABEL = { published: "Published", draft: "Draft", archived: "Archived" } as const;
const CATEGORY_IDEAS = ["Scriptures", "Storybooks", "Daily Practice"];

const AdminProducts = () => {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  /** undefined = form closed, null = new product */
  const [editing, setEditing] = useState<ProductDto | null>();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["admin", "products"],
    queryFn: () => productsAdminApi.list({ page: 1, limit: 200 }),
  });

  const products = data?.items ?? [];
  const query = search.trim().toLowerCase();
  const shown = products.filter(
    (p) =>
      (status === "all" || p.status === status) &&
      (p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)),
  );

  const remove = async (product: ProductDto) => {
    if (!confirm(`Delete "${product.title}"? Orders already placed keep their details.`)) return;
    setDeletingId(product.id);
    try {
      await productsAdminApi.remove(product.id);
      void qc.invalidateQueries({ queryKey: ["products"] });
      await qc.invalidateQueries({ queryKey: ["admin"] });
      toast({ title: "Product deleted" });
    } catch (error) {
      toast({ title: "Product not deleted", description: (error as ApiError).message, variant: "destructive" });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminLayout>
      <main className="p-4 sm:p-6 space-y-5 max-w-5xl">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Products</h1>
            <p className="text-sm text-muted-foreground font-body mt-1">
              Published products appear in the shop. Until then, visitors see samples marked Coming Soon.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <a href={siteUrl("/shop")} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" /> View shop
              </a>
            </Button>
            <Button onClick={() => setEditing(null)}>
              <Plus className="w-4 h-4 mr-2" /> New product
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              aria-label="Search products"
              placeholder="Search by name or category"
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            aria-label="Filter by status"
            className={`${selectClass} sm:w-40`}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All</option>
            {Object.entries(STATUS_LABEL).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {isPending ? (
          <p className="text-sm text-muted-foreground font-body py-12 text-center">Loading…</p>
        ) : isError ? (
          <div className="py-12 text-center space-y-3 font-body text-sm text-muted-foreground">
            <p>Could not load the products.</p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        ) : shown.length === 0 ? (
          <div className="bg-card rounded-xl border border-border p-12 text-center">
            <ShoppingBag className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <p className="font-body text-sm text-muted-foreground">
              {products.length ? "No products match." : "No products yet. Use New product to add the first one."}
            </p>
          </div>
        ) : (
          <ul className="bg-card rounded-xl border border-border divide-y divide-border">
            {shown.map((product) => (
              <li key={product.id} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4">
                <ProductImage
                  src={resolveAssetUrl(product.cover_image_url) ?? null}
                  className="h-14 w-14 shrink-0 rounded-lg"
                />
                <div className="min-w-0 flex-1 font-body">
                  <h2 className="font-body text-sm font-semibold text-foreground break-words">{product.title}</h2>
                  <p className="text-sm text-muted-foreground break-words">
                    {formatInr(product.price_inr)}
                    {product.old_price_inr && <s className="ml-1.5">{formatInr(product.old_price_inr)}</s>} ·{" "}
                    {product.category}
                  </p>
                </div>
                <Badge variant={product.status === "published" ? "default" : "secondary"} className="shrink-0">
                  {STATUS_LABEL[product.status]}
                </Badge>
                <div className="flex shrink-0">
                  <Button variant="ghost" size="icon" aria-label={`Edit ${product.title}`} onClick={() => setEditing(product)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive"
                    aria-label={`Delete ${product.title}`}
                    disabled={deletingId === product.id}
                    onClick={() => remove(product)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
      {editing !== undefined && (
        <ProductFormDialog
          product={editing}
          categories={[...new Set([...products.map((p) => p.category), ...CATEGORY_IDEAS])]}
          onClose={() => setEditing(undefined)}
        />
      )}
    </AdminLayout>
  );
};

export default AdminProducts;
