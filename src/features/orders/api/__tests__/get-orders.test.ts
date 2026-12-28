import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { getOrder, getShopOrders } from "@/features/orders/api/get-orders";

const BASE_URL = "http://backend.test/v1/api";
const ID = "3f2b8c1a-9d4e-4f6a-8b2c-1a2b3c4d5e6f";
const fetchMock = vi.fn<typeof fetch>();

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
});

describe("getOrder", () => {
  test("returns the order of a UUID", async () => {
    respond({ metadata: { id: ID } });

    await expect(getOrder(ID)).resolves.toEqual({ id: ID });
    expect(fetchMock.mock.calls[0][0]).toBe(`${BASE_URL}/order/${ID}`);
  });

  test.each(["shop", `${ID}/cancel`, ""])(
    "makes no request for the id %j",
    async (id) => {
      await expect(getOrder(id)).resolves.toBeNull();
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  test("returns null for a missing order", async () => {
    respond({ message: "Order not found!" }, 404);

    await expect(getOrder(ID)).resolves.toBeNull();
  });

  test("throws when the session is gone", async () => {
    respond({ message: "Not found keyStore" }, 404);

    await expect(getOrder(ID)).rejects.toMatchObject({ status: 404 });
  });
});

describe("getShopOrders", () => {
  test.each([
    [undefined, "page=2&limit=10"],
    ["pending" as const, "page=2&limit=10&status=pending"],
  ])("with status %s requests ?%s", async (status, query) => {
    respond({ metadata: [] });

    await expect(getShopOrders(2, status)).resolves.toEqual([]);
    expect(fetchMock.mock.calls[0][0]).toBe(`${BASE_URL}/order/shop?${query}`);
  });

  test("returns null when the session is gone", async () => {
    respond({ message: "Invalid request" }, 401);

    await expect(getShopOrders(1)).resolves.toBeNull();
  });
});
