import { ProductImage } from "@/components/product-image";
import { ORDER_STATUS_LABELS } from "@/features/orders/constants";
import type { Order } from "@/features/orders/types";
import { formatDate } from "@/lib/format-date";
import { formatPrice } from "@/lib/format-price";

export function OrderList({ orders }: { orders: Order[] }) {
  if (orders.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        No orders to show.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {orders.map((order) => (
        <li key={order.id} className="border p-4">
          <div className="flex flex-wrap justify-between gap-2 border-b pb-3 text-sm">
            <h2 className="font-bold">{order.shop_name}</h2>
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
            {order.order_checkout.totalDiscount > 0 && (
              <p className="text-sm text-success">
                Discount: {formatPrice(-order.order_checkout.totalDiscount)}
              </p>
            )}
            <p className="font-bold">
              Total: {formatPrice(order.order_checkout.totalCheckout)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
