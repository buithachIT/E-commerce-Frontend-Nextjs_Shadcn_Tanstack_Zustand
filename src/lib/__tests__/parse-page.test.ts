import { describe, expect, test } from "vitest";

import { parsePage } from "@/lib/parse-page";

describe("parsePage", () => {
  test("reads a positive whole number", () => {
    expect(parsePage("3")).toBe(3);
  });

  test.each([undefined, "", "abc", "0", "-2", "1.5", "Infinity", "1e30"])(
    "falls back to page 1 for %s",
    (value) => {
      expect(parsePage(value)).toBe(1);
    },
  );
});
