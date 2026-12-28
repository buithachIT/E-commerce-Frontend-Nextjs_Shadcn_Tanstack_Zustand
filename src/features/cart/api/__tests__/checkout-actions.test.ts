import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import {
  placeOrder,
  reviewCheckout,
} from "@/features/cart/api/checkout-actions";
import type { CheckoutRequest, ShippingAddress } from "@/features/cart/types";

const BASE_URL = "http://backend.test/v1/api";
const fetchMock = vi.fn<typeof fetch>();

vi.mock("next/headers", () => ({
  cookies: async () => ({ get: (name: string) => ({ name, value: "1" }) }),
}));

const request: CheckoutRequest = {
  cartId: 1,
  shop_order_ids: [
    {
      shopId: 7,
      shop_discounts: [{ code: "SAVE" }],
      item_products: [{ productId: "p1", quantity: 2 }],
    },
  ],
};
const address: ShippingAddress = {
  name: " Ann ",
  phone: " 0900000000 ",
  address: " 1 Main St ",
};
const totals = { totalPrice: 20, totalDiscount: 5, totalCheckout: 15 };

function respond(body: unknown, status = 200) {
  fetchMock.mockResolvedValueOnce(
    new Response(JSON.stringify(body), { status }),
  );
}

const sentUrls = () => fetchMock.mock.calls.map(([url]) => url);
const sentBody = (call: number) =>
  JSON.parse(fetchMock.mock.calls[call][1]!.body as string);

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BACKEND_API_URL", BASE_URL);
  vi.stubEnv("BACKEND_API_KEY", "test-api-key");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
});

describe("reviewCheckout", () => {
  test("returns the backend's totals", async () => {
    respond({ metadata: { checkout_order: totals } });

    await expect(reviewCheckout(request)).resolves.toEqual({
      success: true,
      data: totals,
    });
    expect(sentUrls()).toEqual([`${BASE_URL}/checkout/review`]);
    expect(sentBody(0)).toEqual(request);
  });
});

describe("placeOrder", () => {
  test("orders with the trimmed address and cash on delivery", async () => {
    respond({ metadata: { checkout_order: totals } });
    respond({ metadata: {} });

    await expect(placeOrder(request, address, 15)).resolves.toStrictEqual({
      success: true,
    });

    expect(sentUrls()).toEqual([
      `${BASE_URL}/checkout/review`,
      `${BASE_URL}/checkout/order`,
    ]);
    expect(fetchMock.mock.calls[1][1]!.method).toBe("POST");
    expect(sentBody(1)).toEqual({
      ...request,
      user_address: {
        name: "Ann",
        phone: "0900000000",
        address: "1 Main St",
      },
      user_payment: { method: "cod" },
    });
  });

  test("does not order when the total has changed", async () => {
    respond({ metadata: { checkout_order: totals } });

    await expect(placeOrder(request, address, 14)).resolves.toEqual({
      success: false,
      message: "Prices have changed. Reload this page to see the new total.",
    });
    expect(sentUrls()).toEqual([`${BASE_URL}/checkout/review`]);
  });

  test("does not order when the review fails", async () => {
    respond({ message: "Voucher has expired" }, 400);

    await expect(placeOrder(request, address, 15)).resolves.toEqual({
      success: false,
      message: "Voucher has expired",
    });
    expect(sentUrls()).toEqual([`${BASE_URL}/checkout/review`]);
  });

  test.each([
    [{ name: "  " }, "Full name is not valid."],
    [{ phone: "1".repeat(21) }, "Phone number is not valid."],
    [{ address: "" }, "Address is not valid."],
  ])("sends nothing for the address %o", async (change, message) => {
    await expect(
      placeOrder(request, { ...address, ...change }, 15),
    ).resolves.toEqual({ success: false, message });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
