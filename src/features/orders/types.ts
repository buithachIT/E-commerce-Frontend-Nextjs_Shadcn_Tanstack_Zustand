import type {
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
} from "@/features/orders/constants";

export type OrderStatus = keyof typeof ORDER_STATUS_LABELS;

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
  buyer_name: string;
  order_status: OrderStatus;
  payment_status: keyof typeof PAYMENT_STATUS_LABELS;
  order_checkout: { totalDiscount: number; totalCheckout: number };
  order_shipping: { name?: string; phone?: string; address?: string };
  created_at: string;
  items: OrderItem[];
};
