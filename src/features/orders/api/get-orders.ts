import "server-only";

import { ordersConfig } from "@/config/orders";
import type { Order, OrderStatus } from "@/features/orders/types";
import { authBackend } from "@/lib/auth-backend";
import { nullIfSignedOut } from "@/lib/is-session-gone";
import { isUuid } from "@/lib/is-uuid";
import { nullIfNotFound } from "@/lib/null-if-not-found";

export function getOrders(page: number) {
  return nullIfSignedOut(authBackend<Order[]>(`/order?${toPageParams(page)}`));
}

export function getShopOrders(page: number, status?: OrderStatus) {
  const params = toPageParams(page);
  if (status) params.set("status", status);
  return nullIfSignedOut(authBackend<Order[]>(`/order/shop?${params}`));
}

export async function getOrder(id: string) {
  // Other values could match another endpoint, such as `/order/shop`.
  if (!isUuid(id)) return null;
  return nullIfNotFound(authBackend<Order>(`/order/${id}`));
}

function toPageParams(page: number) {
  return new URLSearchParams({
    page: String(page),
    limit: String(ordersConfig.pageSize),
  });
}
