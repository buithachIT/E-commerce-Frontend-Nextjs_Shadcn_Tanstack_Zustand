import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import {
  createProduct,
  setProductPublished,
  updateProduct,
} from "@/features/products/api/product-actions";
import type { NewProduct } from "@/features/products/types";

const BASE_URL = "http://backend.test/v1/api";
const fetchMock = vi.fn<typeof fetch>();
const refreshMock = vi.hoisted(() => vi.fn());

vi.mock("next/cache", () => ({ refresh: refreshMock }));
vi.mock("next/headers", () => ({
  cookies: async () => ({ get: (name: string) => ({ name, value: "1" }) }),
}));

const product: NewProduct = {
  name: " Shirt ",
  thumb: "https://img.test/shirt.png",
  description: " Soft ",
  price: 10,
  quantity: 2,
  type: "Clothing",
  categoryId: 4,
  attributes: { brand: "Acme", size: "M", material: "Cotton" },
};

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

describe("createProduct", () => {
  test("sends trimmed text in the backend's fields", async () => {
    respond({ metadata: {} });

    await expect(createProduct(product)).resolves.toEqual({ success: true });

    expect(JSON.parse(fetchMock.mock.calls[0][1]!.body as string)).toEqual({
      product_name: "Shirt",
      product_thumb: "https://img.test/shirt.png",
      product_description: "Soft",
      product_price: 10,
      product_quantity: 2,
      product_type: "Clothing",
      product_category_id: 4,
      product_attributes: product.attributes,
    });
  });

  test("sends a null category when none is chosen", async () => {
    respond({ metadata: {} });

    await createProduct({ ...product, categoryId: null });

    expect(JSON.parse(fetchMock.mock.calls[0][1]!.body as string)).toHaveProperty(
      "product_category_id",
      null,
    );
  });

  test("sends nothing for an invalid product", async () => {
    await expect(createProduct({ ...product, price: -1 })).resolves.toEqual({
      success: false,
      message: "Price is not valid.",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("updateProduct", () => {
  test("patches the product", async () => {
    respond({ metadata: {} });

    await expect(updateProduct("a/b", product)).resolves.toEqual({
      success: true,
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/product/a%2Fb`);
    expect(init!.method).toBe("PATCH");
    expect(JSON.parse(init!.body as string)).toMatchObject({
      product_name: "Shirt",
      product_price: 10,
    });
  });

  test("sends nothing for an invalid product", async () => {
    await expect(
      updateProduct("p1", { ...product, name: " " }),
    ).resolves.toEqual({ success: false, message: "Name is required." });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("setProductPublished", () => {
  test.each([
    [true, "publish"],
    [false, "un-publish"],
  ])("with %s calls %s and refreshes the page", async (isPublished, action) => {
    respond({ metadata: {} });

    await setProductPublished("a/b", isPublished);

    expect(fetchMock.mock.calls[0][0]).toBe(`${BASE_URL}/product/${action}/a%2Fb`);
    expect(refreshMock).toHaveBeenCalledOnce();
  });

  test("does not refresh when the backend rejects the change", async () => {
    respond({ message: "Product not found" }, 404);

    await expect(setProductPublished("p1", true)).resolves.toEqual({
      success: false,
      message: "Product not found",
    });
    expect(refreshMock).not.toHaveBeenCalled();
  });
});
