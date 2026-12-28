"use server";

import { toActionResult, type ActionResult } from "@/lib/action-result";
import { authBackend } from "@/lib/auth-backend";

export async function addToCart(productId: string): Promise<ActionResult> {
  return toActionResult(
    authBackend("/cart/add", {
      method: "POST",
      json: { product: { product_id: productId, quantity: 1 } },
    }),
  );
}

export async function decreaseCartItem(
  productId: string,
  quantity: number,
): Promise<ActionResult> {
  return toActionResult(
    authBackend("/cart/update", {
      method: "POST",
      json: {
        product: {
          product_id: productId,
          quantity: quantity - 1,
          old_quantity: quantity,
        },
      },
    }),
  );
}

export async function removeCartItem(productId: string): Promise<ActionResult> {
  return toActionResult(
    authBackend(`/cart/item/${encodeURIComponent(productId)}`, {
      method: "DELETE",
    }),
  );
}

export async function clearCart(): Promise<ActionResult> {
  return toActionResult(authBackend("/cart", { method: "DELETE" }));
}
