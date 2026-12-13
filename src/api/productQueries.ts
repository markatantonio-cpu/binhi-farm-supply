import { useQuery } from "@tanstack/react-query";
import { fetchProductById, fetchProducts } from "@/api/products";

export function useProductsQuery() {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
}

export function useProductQuery(id: string) {
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => fetchProductById(id),
  });
}
