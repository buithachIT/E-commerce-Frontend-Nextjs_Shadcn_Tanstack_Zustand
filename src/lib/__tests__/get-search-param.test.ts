import { describe, expect, test } from "vitest";

import { getSearchParam } from "@/lib/get-search-param";

describe("getSearchParam", () => {
  test.each([
    [{ q: "shirt" }, "shirt"],
    [{ q: ["shirt", "hat"] }, "shirt"],
    [{}, undefined],
  ])("reads the first value from %o", (params, expected) => {
    expect(getSearchParam(params, "q")).toBe(expected);
  });
});
