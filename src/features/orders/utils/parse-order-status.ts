import { ORDER_STATUS_LABELS } from "@/features/orders/constants";
import type { OrderStatus } from "@/features/orders/types";

export function parseOrderStatus(value: string | undefined) {
  return value !== undefined && Object.hasOwn(ORDER_STATUS_LABELS, value)
    ? (value as OrderStatus)
    : undefined;
}
