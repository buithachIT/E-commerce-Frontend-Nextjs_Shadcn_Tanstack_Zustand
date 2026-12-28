import "server-only";

import { ordersConfig } from "@/config/orders";
import type { Order } from "@/features/orders/types";
import { authBackend } from "@/lib/auth-backend";
import { nullIfSignedOut } from "@/lib/is-session-gone";

export function getOrders(page: number) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(ordersConfig.pageSize),
  });
  return nullIfSignedOut(authBackend<Order[]>(`/order?${params}`));
}
