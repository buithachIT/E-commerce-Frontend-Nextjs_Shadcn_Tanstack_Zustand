"use server";

import { refresh } from "next/cache";

import type { NewProduct } from "@/features/products/types";
import { getProductError } from "@/features/products/utils/get-product-error";
import { toActionResult, type ActionResult } from "@/lib/action-result";
import { authBackend } from "@/lib/auth-backend";

export async function createProduct(product: NewProduct): Promise<ActionResult> {
  const message = getProductError(product);
  if (message) return { success: false, message };

  return toActionResult(
    authBackend("/product", {
      method: "POST",
      json: toRequestBody(product),
    }),
  );
}

export async function updateProduct(
  id: string,
  product: NewProduct,
): Promise<ActionResult> {
  const message = getProductError(product);
  if (message) return { success: false, message };

  return toActionResult(
    authBackend(`/product/${encodeURIComponent(id)}`, {
      method: "PATCH",
      json: toRequestBody(product),
    }),
  );
}

export async function setProductPublished(
  id: string,
  isPublished: boolean,
): Promise<ActionResult> {
  const action = isPublished ? "publish" : "un-publish";
  const result = await toActionResult(
    authBackend(`/product/${action}/${encodeURIComponent(id)}`, {
      method: "PUT",
    }),
  );
  if (result.success) refresh();
  return result;
}

function toRequestBody(product: NewProduct) {
  return {
    product_name: product.name.trim(),
    product_thumb: product.thumb,
    product_description: product.description.trim(),
    product_price: product.price,
    product_quantity: product.quantity,
    product_type: product.type,
    product_category_id: product.categoryId,
    product_attributes: product.attributes,
  };
}
