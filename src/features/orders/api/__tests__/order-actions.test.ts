import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import {
  cancelOrder,
  updateShopOrderStatus,
} from "@/features/orders/api/order-actions";

const BASE_URL = "http://backend.test/v1/api";
const fetchMock = vi.fn<typeof fetch>();
const refreshMock = vi.hoisted(() => vi.fn());

vi.mock("next/cache", () => ({ refresh: refreshMock }));
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: (name: string) => ({ name, value: "1" }) }),
}));

function respond(body: unknown, status = 200) {
  fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
}

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BACKEND_API_URL", BASE_URL);
  vi.stubEnv("BACKEND_API_KEY", "test-api-key");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
  refreshMock.mockReset();
});

describe("cancelOrder", () => {
  test("posts the cancellation and refreshes the page", async () => {
    respond({ metadata: {} });

    await expect(cancelOrder("a/b")).resolves.toEqual({ success: true });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/order/a%2Fb/cancel`);
    expect(init!.method).toBe("POST");
    expect(refreshMock).toHaveBeenCalledOnce();
  });

  test("returns the backend's reason without refreshing", async () => {
    const message = "Cannot change order from confirmed to cancelled!";
    respond({ message }, 409);

    await expect(cancelOrder("o1")).resolves.toEqual({
      success: false,
      message,
    });
    expect(refreshMock).not.toHaveBeenCalled();
  });
});

describe("updateShopOrderStatus", () => {
  test("patches the status and refreshes the page", async () => {
    respond({ metadata: {} });

    await expect(updateShopOrderStatus("a/b", "confirmed")).resolves.toEqual({
      success: true,
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/order/shop/a%2Fb/status`);
    expect(init!.method).toBe("PATCH");
    expect(JSON.parse(init!.body as string)).toEqual({ status: "confirmed" });
    expect(refreshMock).toHaveBeenCalledOnce();
  });

  test("does not refresh when the backend rejects the change", async () => {
    respond({ message: "Order not found!" }, 404);

    await expect(updateShopOrderStatus("o1", "shipped")).resolves.toEqual({
      success: false,
      message: "Order not found!",
    });
    expect(refreshMock).not.toHaveBeenCalled();
  });
});
