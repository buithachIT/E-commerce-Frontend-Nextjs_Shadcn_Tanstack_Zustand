import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { getProducts, searchProducts } from "@/features/products/api/get-products";

const BASE_URL = "http://backend.test/v1/api";
const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockImplementation(async () => new Response('{"metadata":[]}'));
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BACKEND_API_URL", BASE_URL);
  vi.stubEnv("BACKEND_API_KEY", "test-api-key");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
});

describe("product requests", () => {
  test("asks for one page of products", async () => {
    await getProducts(2);

    expect(fetchMock.mock.calls[0][0]).toBe(
      `${BASE_URL}/product/find-all?page=2&limit=20`,
    );
  });

  test("keeps the search text inside one path segment", async () => {
    await searchProducts("a/b?c #d");

    expect(fetchMock.mock.calls[0][0]).toBe(
      `${BASE_URL}/product/search/a%2Fb%3Fc%20%23d`,
    );
  });

  test.each([".", ".."])("returns nothing for '%s' without a request", async (text) => {
    await expect(searchProducts(text)).resolves.toEqual([]);

    expect(fetchMock).not.toHaveBeenCalled();
  });
});
