import type { ORDER_STATUS_LABELS } from "@/features/orders/constants";

export type OrderItem = {
  product_id: string;
  product_name: string;
  product_price: string;
  product_thumb: string;
  quantity: number;
  total_price: string;
};

export type Order = {
  id: string;
  shop_name: string;
  order_status: keyof typeof ORDER_STATUS_LABELS;
  order_checkout: { totalDiscount: number; totalCheckout: number };
  created_at: string;
  items: OrderItem[];
};
