import { describe, expect, test } from "vitest";

import type { NewProduct } from "@/features/products/types";
import { getProductError } from "@/features/products/utils/get-product-error";

const product: NewProduct = {
  name: "Shirt",
  thumb: "https://img.test/shirt.png",
  description: "",
  price: 10,
  quantity: 0,
  type: "Clothing",
  categoryId: 4,
  attributes: { brand: "Acme", size: "M", material: "Cotton" },
};

describe("getProductError", () => {
  test.each<Partial<NewProduct>>([
    {},
    { price: 9_999_999_999, quantity: 2_147_483_647 },
  ])("accepts a valid product %o", (change) => {
    expect(getProductError({ ...product, ...change })).toBeUndefined();
  });

  test.each<[Partial<NewProduct>, string]>([
    [{ name: "  " }, "Name is required."],
    [{ thumb: "x.png" }, "Image URL must start with http:// or https://."],
    [{ price: 0 }, "Price is not valid."],
    [{ price: NaN }, "Price is not valid."],
    [{ price: 10_000_000_000 }, "Price is not valid."],
    [{ quantity: -1 }, "Quantity is not valid."],
    [{ quantity: 1.5 }, "Quantity is not valid."],
    [{ quantity: 2_147_483_648 }, "Quantity is not valid."],
    [{ type: "toString" as NewProduct["type"] }, "Product type is not valid."],
    [{ attributes: { brand: "Acme", size: " " } }, "Size is required."],
    [{ type: "Electronic" }, "Manufacturer is required."],
  ])("rejects %o", (change, message) => {
    expect(getProductError({ ...product, ...change })).toBe(message);
  });
});
