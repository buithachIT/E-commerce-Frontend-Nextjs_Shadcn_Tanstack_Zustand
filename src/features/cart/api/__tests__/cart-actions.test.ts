import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import {
  addToCart,
  clearCart,
  decreaseCartItem,
  removeCartItem,
} from "@/features/cart/api/cart-actions";

const BASE_URL = "http://backend.test/v1/api";
const fetchMock = vi.fn<typeof fetch>();

vi.mock("next/headers", () => ({
  cookies: async () => ({ get: (name: string) => ({ name, value: "1" }) }),
}));

beforeEach(() => {
  fetchMock.mockImplementation(async () => new Response('{"metadata":{}}'));
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BACKEND_API_URL", BASE_URL);
  vi.stubEnv("BACKEND_API_KEY", "test-api-key");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
});

describe("cart actions", () => {
  test("adds one unit of the product", async () => {
    await expect(addToCart("p1")).resolves.toEqual({ success: true });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/cart/add`);
    expect(init!.method).toBe("POST");
    expect(JSON.parse(init!.body as string)).toEqual({
      product: { product_id: "p1", quantity: 1 },
    });
  });

  test("lowers the quantity by one and sends the old quantity", async () => {
    await decreaseCartItem("p1", 3);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/cart/update`);
    expect(init!.method).toBe("POST");
    expect(JSON.parse(init!.body as string)).toEqual({
      product: { product_id: "p1", quantity: 2, old_quantity: 3 },
    });
  });

  test.each([
    ["removes one item", () => removeCartItem("a/b"), "/cart/item/a%2Fb"],
    ["clears the cart", () => clearCart(), "/cart"],
  ])("%s", async (_, action, path) => {
    await action();

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}${path}`);
    expect(init!.method).toBe("DELETE");
  });
});
