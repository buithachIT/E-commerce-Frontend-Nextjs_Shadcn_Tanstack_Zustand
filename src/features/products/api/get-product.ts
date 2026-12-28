import "server-only";

import { cache } from "react";

import type { ProductDetail } from "@/features/products/types";
import { authBackend } from "@/lib/auth-backend";
import { backend } from "@/lib/backend";
import { isUuid } from "@/lib/is-uuid";
import { nullIfNotFound } from "@/lib/null-if-not-found";

export const getProduct = cache((id: string) =>
  // Other values could match another endpoint, such as `/product/find-all`.
  isUuid(id)
    ? nullIfNotFound(backend<ProductDetail>(`/product/${id}`))
    : Promise.resolve(null),
);

export function getOwnProduct(id: string) {
  return nullIfNotFound(authBackend<ProductDetail>(`/product/manage/${encodeURIComponent(id)}`));
}
