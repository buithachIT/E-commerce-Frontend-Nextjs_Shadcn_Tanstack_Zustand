import "server-only";

import { productsConfig } from "@/config/products";
import type { Product } from "@/features/products/types";
import { backend } from "@/lib/backend";

export function getProducts(page: number) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(productsConfig.pageSize),
  });
  return backend<Product[]>(`/product/find-all?${params}`);
}

export async function searchProducts(text: string) {
  // fetch resolves these as path segments and calls another endpoint.
  if (text === "." || text === "..") return [];
  return backend<Product[]>(`/product/search/${encodeURIComponent(text)}`);
}
