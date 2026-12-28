import { describe, expect, test } from "vitest";

import { isHttpUrl } from "@/lib/is-http-url";

describe("isHttpUrl", () => {
  test.each(["http://a.test/x.png", "HTTPS://a.test"])("accepts %s", (value) => {
    expect(isHttpUrl(value)).toBe(true);
  });

  test.each([
    "",
    "https://",
    "//a.test/x.png",
    "/x.png",
    "ftp://a.test",
    "javascript:alert(1)",
  ])("rejects '%s'", (value) => {
    expect(isHttpUrl(value)).toBe(false);
  });
});
