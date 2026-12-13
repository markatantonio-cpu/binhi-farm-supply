import { PRODUCTS } from "@/data/products";
import { productListSchema } from "@/schemas";
import type { Product } from "@/types";
import { getById } from "@/utils/getById";

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// pretends to call a real API: the data comes back as plain JSON (unknown),
// so it has to pass the Zod check before the app trusts it
export async function fetchProducts(): Promise<Product[]> {
  await wait(500);
  const response: unknown = JSON.parse(JSON.stringify(PRODUCTS));

  const result = productListSchema.safeParse(response);
  if (!result.success) {
    throw new Error("The product catalog sent back data in the wrong format.");
  }
  return result.data;
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const products = await fetchProducts();
  return getById(products, id) ?? null;
}
