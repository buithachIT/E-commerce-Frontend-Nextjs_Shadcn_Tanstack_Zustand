import { describe, expect, test } from "vitest";

import { parseOrderStatus } from "@/features/orders/utils/parse-order-status";

describe("parseOrderStatus", () => {
  test("keeps a known status", () => {
    expect(parseOrderStatus("pending")).toBe("pending");
  });

  test.each([undefined, "", "Pending", "unknown", "toString", "__proto__"])(
    "ignores %j",
    (value) => {
      expect(parseOrderStatus(value)).toBeUndefined();
    },
  );
});
