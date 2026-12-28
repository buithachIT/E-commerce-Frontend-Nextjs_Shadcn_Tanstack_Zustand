"use server";

import { CASH_ON_DELIVERY, SHIPPING_FIELDS } from "@/features/cart/constants";
import type {
  CheckoutRequest,
  CheckoutTotals,
  ShippingAddress,
} from "@/features/cart/types";
import {
  toActionResult,
  toDataResult,
  type ActionResult,
  type DataResult,
} from "@/lib/action-result";
import { authBackend } from "@/lib/auth-backend";

type CheckoutReview = { checkout_order: CheckoutTotals };

export async function reviewCheckout({
  cartId,
  shop_order_ids,
}: CheckoutRequest): Promise<DataResult<CheckoutTotals>> {
  return toDataResult(
    authBackend<CheckoutReview>("/checkout/review", {
      method: "POST",
      json: { cartId, shop_order_ids },
    }).then(({ checkout_order }) => checkout_order),
  );
}

export async function placeOrder(
  request: CheckoutRequest,
  address: ShippingAddress,
  expectedTotal: number,
): Promise<ActionResult> {
  const shipping: Record<string, string> = {};
  for (const [name, { label, maxLength }] of Object.entries(SHIPPING_FIELDS)) {
    const value = address[name as keyof ShippingAddress].trim();
    if (!value || value.length > maxLength) {
      return { success: false, message: `${label} is not valid.` };
    }
    shipping[name] = value;
  }

  // The backend orders at the current price, which may not be the one shown.
  const review = await reviewCheckout(request);
  if (!review.success) return review;
  if (review.data.totalCheckout !== expectedTotal) {
    return {
      success: false,
      message: "Prices have changed. Reload this page to see the new total.",
    };
  }

  return toActionResult(
    authBackend("/checkout/order", {
      method: "POST",
      json: {
        cartId: request.cartId,
        shop_order_ids: request.shop_order_ids,
        user_address: shipping,
        user_payment: { method: CASH_ON_DELIVERY },
      },
    }),
  );
}
