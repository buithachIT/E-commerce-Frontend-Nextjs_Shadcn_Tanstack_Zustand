"use server";

import { refresh } from "next/cache";

import type { OrderStatus } from "@/features/orders/types";
import { toActionResult, type ActionResult } from "@/lib/action-result";
import { authBackend } from "@/lib/auth-backend";

export async function cancelOrder(id: string): Promise<ActionResult> {
  return refreshOnSuccess(
    authBackend(`/order/${encodeURIComponent(id)}/cancel`, { method: "POST" }),
  );
}

export async function updateShopOrderStatus(
  id: string,
  status: OrderStatus,
): Promise<ActionResult> {
  return refreshOnSuccess(
    authBackend(`/order/shop/${encodeURIComponent(id)}/status`, {
      method: "PATCH",
      json: { status },
    }),
  );
}

async function refreshOnSuccess(request: Promise<unknown>) {
  const result = await toActionResult(request);
  if (result.success) refresh();
  return result;
}
