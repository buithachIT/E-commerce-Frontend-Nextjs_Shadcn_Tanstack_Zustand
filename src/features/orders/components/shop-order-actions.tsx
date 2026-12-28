import { updateShopOrderStatus } from "@/features/orders/api/order-actions";
import { CancelOrderButton } from "@/features/orders/components/cancel-order-button";
import { OrderStepButton } from "@/features/orders/components/order-step-button";
import {
  NEXT_SHOP_STEP,
  SHOP_CANCELLABLE_STATUSES,
} from "@/features/orders/constants";
import type { Order } from "@/features/orders/types";

export function ShopOrderActions({ order }: { order: Order }) {
  const nextStep = NEXT_SHOP_STEP[order.order_status];
  if (!nextStep) return null;

  return (
    <div className="mt-4 flex flex-wrap justify-end gap-2">
      {SHOP_CANCELLABLE_STATUSES.includes(order.order_status) && (
        <CancelOrderButton
          action={updateShopOrderStatus.bind(null, order.id, "cancelled")}
        />
      )}
      <OrderStepButton
        key={nextStep.status}
        orderId={order.id}
        status={nextStep.status}
        label={nextStep.label}
      />
    </div>
  );
}
