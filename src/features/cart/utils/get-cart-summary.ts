import type { CartItem } from "@/features/cart/types";

export function getCartSummary(items: CartItem[]) {
  return items.reduce(
    (summary, { quantity, product_price }) => ({
      quantity: summary.quantity + quantity,
      total: summary.total + quantity * Number(product_price),
    }),
    { quantity: 0, total: 0 },
  );
}
