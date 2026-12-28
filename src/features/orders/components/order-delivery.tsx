import { PAYMENT_STATUS_LABELS } from "@/features/orders/constants";
import type { Order } from "@/features/orders/types";

export function OrderDelivery({ order }: { order: Order }) {
  const { name, phone, address } = order.order_shipping;

  return (
    <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-t pt-3 text-sm">
      <dt className="text-muted-foreground">Deliver to</dt>
      <dd className="min-w-0 break-words">
        {[name, phone, address].filter(Boolean).join(", ")}
      </dd>
      <dt className="text-muted-foreground">Payment</dt>
      <dd>{PAYMENT_STATUS_LABELS[order.payment_status]}</dd>
    </dl>
  );
}
