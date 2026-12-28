import "server-only";

import { productsConfig } from "@/config/products";
import type { Product } from "@/features/products/types";
import { backend } from "@/lib/backend";

type ProductFilter = {
  page: number;
  category?: string;
};

export function getProducts({ page, category }: ProductFilter) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(productsConfig.pageSize),
  });
  if (category) params.set("category", category);
  return backend<Product[]>(`/product/find-all?${params}`);
}

export async function searchProducts(text: string) {
  // fetch resolves these as path segments and calls another endpoint.
  if (text === "." || text === "..") return [];
  return backend<Product[]>(`/product/search/${encodeURIComponent(text)}`);
}
