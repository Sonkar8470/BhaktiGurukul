import { useQuery } from "@tanstack/react-query";
import { productsPublicApi } from "@/api/index";
import { sampleProducts, toProduct } from "@/lib/products";

/** Products for the shop. Shows samples, which cannot be ordered, until the first one is published. */
export function useProducts(enabled = true) {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["products"],
    queryFn: async () => (await productsPublicApi.list({ page: 1, limit: 200 })).items.map(toProduct),
    staleTime: 60_000,
    enabled,
  });
  const isSample = data?.length === 0;
  const products = isSample ? sampleProducts : (data ?? []);
  return {
    products,
    categories: [...new Set(products.map((p) => p.category))],
    isSample,
    isPending,
    isError: isError && !data,
    refetch,
  };
}
