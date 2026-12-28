import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { createVoucher } from "@/features/vouchers/api/create-voucher";
import type { NewVoucher } from "@/features/vouchers/types";

const BASE_URL = "http://backend.test/v1/api";
const fetchMock = vi.fn<typeof fetch>();

vi.mock("next/headers", () => ({
  cookies: async () => ({ get: (name: string) => ({ name, value: "1" }) }),
}));

const voucher: NewVoucher = {
  name: " Sale ",
  code: " SAVE10 ",
  type: "percentage",
  value: 10,
  maxValue: 5000,
  minOrderValue: 20000,
  maxUses: 100,
  maxUsesPerUser: 1,
  startDate: "2999-01-01T00:00:00Z",
  endDate: "2999-02-01T00:00:00Z",
};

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

describe("createVoucher", () => {
  test("sends trimmed text in the backend's fields", async () => {
    await expect(createVoucher(voucher)).resolves.toEqual({ success: true });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${BASE_URL}/discount`);
    expect(init!.method).toBe("POST");
    expect(JSON.parse(init!.body as string)).toEqual({
      name: "Sale",
      code: "SAVE10",
      type: "percentage",
      value: 10,
      max_value: 5000,
      min_order_value: 20000,
      max_uses: 100,
      max_uses_per_user: 1,
      start_date: "2999-01-01T00:00:00Z",
      end_date: "2999-02-01T00:00:00Z",
      applies_to: "all",
    });
  });

  test("sends nothing for an invalid voucher", async () => {
    await expect(createVoucher({ ...voucher, value: 101 })).resolves.toEqual({
      success: false,
      message: "Discount is not valid.",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
