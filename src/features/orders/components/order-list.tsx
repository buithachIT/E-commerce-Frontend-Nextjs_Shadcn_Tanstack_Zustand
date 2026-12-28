import type { ReactNode } from "react";

import type { Order } from "@/features/orders/types";

type OrderListProps = {
  orders: Order[];
  renderOrder: (order: Order) => ReactNode;
};

export function OrderList({ orders, renderOrder }: OrderListProps) {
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
        <li key={order.id}>{renderOrder(order)}</li>
      ))}
    </ul>
  );
}
