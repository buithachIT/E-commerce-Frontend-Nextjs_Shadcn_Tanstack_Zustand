import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import type { NewVoucher } from "@/features/vouchers/types";
import { getVoucherError } from "@/features/vouchers/utils/get-voucher-error";

const voucher: NewVoucher = {
  name: "Sale",
  code: "SAVE10",
  type: "percentage",
  value: 10,
  maxValue: 0,
  minOrderValue: 0,
  maxUses: 100,
  maxUsesPerUser: 1,
  startDate: "2030-01-01T00:00:00Z",
  endDate: "2030-02-01T00:00:00Z",
};

beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2030-01-15T00:00:00Z") });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getVoucherError", () => {
  test.each<Partial<NewVoucher>>([
    {},
    { value: 100 },
    { type: "fixed_amount", value: 50000 },
  ])("accepts %o", (change) => {
    expect(getVoucherError({ ...voucher, ...change })).toBeUndefined();
  });

  test.each<[Partial<NewVoucher>, string]>([
    [{ name: " " }, "Name is required."],
    [{ code: " " }, "Code is required."],
    [{ type: "toString" as NewVoucher["type"] }, "Voucher type is not valid."],
    [{ value: 0 }, "Discount is not valid."],
    [{ value: 101 }, "Discount is not valid."],
    [{ value: NaN }, "Discount is not valid."],
    [{ maxValue: -1 }, "Amount is not valid."],
    [{ minOrderValue: NaN }, "Amount is not valid."],
    [{ maxUses: 1.5 }, "Number of uses is not valid."],
    [{ maxUsesPerUser: -1 }, "Number of uses is not valid."],
    [{ startDate: "" }, "Dates are not valid."],
    [
      { endDate: voucher.startDate },
      "The end date must be after the start date.",
    ],
    [
      { endDate: "2030-01-15T00:00:00Z" },
      "The end date must be in the future.",
    ],
  ])("rejects %o", (change, message) => {
    expect(getVoucherError({ ...voucher, ...change })).toBe(message);
  });
});
