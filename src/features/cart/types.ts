export type CartItem = {
  cart_id: number;
  product_id: string;
  product_shop: number;
  shop_name: string;
  quantity: number;
  product_name: string;
  product_price: string;
  product_thumb: string;
};

export type VoucherCodes = Record<number, string>;

export type ShopOrder = {
  shopId: number;
  shop_discounts: { code: string }[];
  item_products: { productId: string; quantity: number }[];
};

export type CheckoutRequest = {
  cartId: number;
  shop_order_ids: ShopOrder[];
};

export type CheckoutTotals = {
  totalPrice: number;
  totalDiscount: number;
  totalCheckout: number;
};

export type ShippingAddress = {
  name: string;
  phone: string;
  address: string;
};
