import type { ReactNode } from "react";

import { ProductImage } from "@/components/product-image";
import { ORDER_STATUS_LABELS } from "@/features/orders/constants";
import type { Order } from "@/features/orders/types";
import { formatDate } from "@/lib/format-date";
import { formatPrice } from "@/lib/format-price";

type OrderCardProps = {
  order: Order;
  title: string;
  children?: ReactNode;
};

export function OrderCard({ order, title, children }: OrderCardProps) {
  const { totalDiscount, totalCheckout } = order.order_checkout;

  return (
    <article className="border p-4">
      <div className="flex flex-wrap justify-between gap-2 border-b pb-3 text-sm">
        <h2 className="font-bold">{title}</h2>
        <p className="text-muted-foreground">
          {formatDate(order.created_at)} ·{" "}
          {ORDER_STATUS_LABELS[order.order_status]}
        </p>
      </div>
      <ul className="space-y-3 py-3">
        {order.items.map((item) => (
          <li key={item.product_id} className="flex gap-3 text-sm">
            <div className="w-14 shrink-0">
              <ProductImage src={item.product_thumb} alt="" />
            </div>
            <p className="flex-1">
              {item.product_name} × {item.quantity}
            </p>
            <p>{formatPrice(Number(item.total_price))}</p>
          </li>
        ))}
      </ul>
      <div className="border-t pt-3 text-right">
        {totalDiscount > 0 && (
          <p className="text-sm text-success">
            Discount: {formatPrice(-totalDiscount)}
          </p>
        )}
        <p className="font-bold">Total: {formatPrice(totalCheckout)}</p>
      </div>
      {children}
    </article>
  );
}
