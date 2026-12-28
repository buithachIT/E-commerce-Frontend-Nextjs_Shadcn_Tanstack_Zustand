import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import {
  getOwnProduct,
  getProduct,
} from "@/features/products/api/get-product";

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

describe("getProduct", () => {
  test("returns the product of a UUID", async () => {
    respond({ metadata: { id: ID } });

    await expect(getProduct(ID)).resolves.toEqual({ id: ID });
    expect(fetchMock.mock.calls[0][0]).toBe(`${BASE_URL}/product/${ID}`);
  });

  test.each(["find-all", `${ID}/x`, `x${ID}`, ""])(
    "makes no request for the id %j",
    async (id) => {
      await expect(getProduct(id)).resolves.toBeNull();
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  test("returns null for a missing product", async () => {
    respond({ message: "Product not found" }, 404);

    await expect(getProduct(ID)).resolves.toBeNull();
  });

  test("throws on a server error", async () => {
    respond({ message: "boom" }, 500);

    await expect(getProduct(ID)).rejects.toMatchObject({ status: 500 });
  });
});

describe("getOwnProduct", () => {
  test("returns null for a missing product", async () => {
    respond({ message: "Product not found" }, 404);

    await expect(getOwnProduct("a/b")).resolves.toBeNull();
    expect(fetchMock.mock.calls[0][0]).toBe(
      `${BASE_URL}/product/manage/a%2Fb`,
    );
  });

  test.each([
    [404, "Not found keyStore"],
    [401, "Invalid request"],
    [500, "boom"],
  ])("throws on %i %s", async (status, message) => {
    respond({ message }, status);

    await expect(getOwnProduct(ID)).rejects.toMatchObject({ status, message });
  });
});
