import { describe, expect, test } from "vitest";

import { buildCheckoutRequest } from "@/features/cart/utils/build-checkout-request";

const item = {
  cart_id: 1,
  product_shop: 7,
  shop_name: "Shop A",
  product_id: "p1",
  quantity: 2,
  product_name: "Shirt",
  product_price: "10.00",
  product_thumb: "",
};
const items = [
  item,
  { ...item, product_shop: 8, product_id: "p2", quantity: 1 },
  { ...item, product_id: "p3", quantity: 3 },
];

describe("buildCheckoutRequest", () => {
  test("groups items by shop and applies a voucher to its own shop only", () => {
    expect(buildCheckoutRequest(items, { 8: "SAVE", 9: "OTHER" })).toEqual({
      cartId: 1,
      shop_order_ids: [
        {
          shopId: 7,
          shop_discounts: [],
          item_products: [
            { productId: "p1", quantity: 2 },
            { productId: "p3", quantity: 3 },
          ],
        },
        {
          shopId: 8,
          shop_discounts: [{ code: "SAVE" }],
          item_products: [{ productId: "p2", quantity: 1 }],
        },
      ],
    });
  });

  test("treats an empty code as no voucher", () => {
    const request = buildCheckoutRequest([item], { 7: "" });

    expect(request.shop_order_ids[0].shop_discounts).toEqual([]);
  });
});
