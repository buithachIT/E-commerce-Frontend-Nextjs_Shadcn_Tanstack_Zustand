import "server-only";

import { cache } from "react";

import { HTTP_STATUS } from "@/constants/http-status";
import type { ProductDetail } from "@/features/products/types";
import { authBackend } from "@/lib/auth-backend";
import { backend } from "@/lib/backend";
import { HttpError } from "@/lib/http-error";
import { isSessionGone } from "@/lib/is-session-gone";
import { isUuid } from "@/lib/is-uuid";

export const getProduct = cache((id: string) =>
  // Other values could match another endpoint, such as `/product/find-all`.
  isUuid(id)
    ? nullIfNotFound(backend<ProductDetail>(`/product/${id}`))
    : Promise.resolve(null),
);

export function getOwnProduct(id: string) {
  return nullIfNotFound(authBackend<ProductDetail>(`/product/manage/${encodeURIComponent(id)}`));
}

async function nullIfNotFound<T>(request: Promise<T>) {
  try {
    return await request;
  } catch (error) {
    if (
      error instanceof HttpError &&
      error.status === HTTP_STATUS.NOT_FOUND &&
      !isSessionGone(error)
    ) {
      return null;
    }
    throw error;
  }
}
