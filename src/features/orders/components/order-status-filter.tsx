import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES, STATUS_QUERY_PARAM } from "@/constants/routes";
import { ORDER_STATUS_LABELS } from "@/features/orders/constants";
import type { OrderStatus } from "@/features/orders/types";

export function OrderStatusFilter({ current }: { current?: OrderStatus }) {
  const options = [[undefined, "All"], ...Object.entries(ORDER_STATUS_LABELS)];

  return (
    <nav aria-label="Order status" className="mb-6 flex flex-wrap gap-2">
      {options.map(([status, label]) => (
        <Link
          key={label}
          href={{
            pathname: ROUTES.SHOP_ORDERS,
            query: status ? { [STATUS_QUERY_PARAM]: status } : {},
          }}
          aria-current={status === current ? "page" : undefined}
          className={buttonVariants({
            variant: status === current ? "default" : "outline",
            size: "sm",
          })}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
