import { describe, expect, test } from "vitest";

import { getCartSummary } from "@/features/cart/utils/get-cart-summary";

const item = {
  cart_id: 1,
  product_shop: 7,
  shop_name: "Shop A",
  product_id: "p1",
  quantity: 1,
  product_name: "Shirt",
  product_price: "10.00",
  product_thumb: "",
};

describe("getCartSummary", () => {
  test("is zero for an empty cart", () => {
    expect(getCartSummary([])).toEqual({ quantity: 0, total: 0 });
  });

  test("multiplies string prices by quantity", () => {
    const items = [
      { ...item, quantity: 2 },
      { ...item, product_id: "p2", quantity: 3, product_price: "2.50" },
    ];

    expect(getCartSummary(items)).toEqual({ quantity: 5, total: 27.5 });
  });
});
