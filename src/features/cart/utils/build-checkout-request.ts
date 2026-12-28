import type {
  CartItem,
  CheckoutRequest,
  VoucherCodes,
} from "@/features/cart/types";

export function groupByShop(items: CartItem[]) {
  return [...Map.groupBy(items, (item) => item.product_shop)].map(
    ([shopId, shopItems]) => ({
      shopId,
      shopName: shopItems[0].shop_name,
      items: shopItems,
    }),
  );
}

export function buildCheckoutRequest(
  items: CartItem[],
  vouchers: VoucherCodes,
): CheckoutRequest {
  return {
    cartId: items[0].cart_id,
    shop_order_ids: groupByShop(items).map(({ shopId, items: shopItems }) => ({
      shopId,
      shop_discounts: vouchers[shopId] ? [{ code: vouchers[shopId] }] : [],
      item_products: shopItems.map(({ product_id, quantity }) => ({
        productId: product_id,
        quantity,
      })),
    })),
  };
}
