import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { onRouterTransitionStart } from "@/instrumentation-client";

const startMock = vi.hoisted(() => vi.fn());

vi.mock("nprogress", () => ({
  default: { configure: vi.fn(), start: startMock },
}));

beforeEach(() => {
  vi.stubGlobal("window", {
    location: {
      href: "http://shop.test/search?q=a",
      pathname: "/search",
      search: "?q=a",
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  startMock.mockReset();
});

describe("onRouterTransitionStart", () => {
  test.each([
    ["/cart", "push"],
    ["/search?q=b", "replace"],
  ] as const)("starts the progress bar for %s", (url, type) => {
    onRouterTransitionStart(url, type);

    expect(startMock).toHaveBeenCalledOnce();
  });

  test.each([
    ["/search?q=a", "push"],
    ["#reviews", "push"],
    ["/cart", "traverse"],
  ] as const)("does not start it for %s (%s)", (url, type) => {
    onRouterTransitionStart(url, type);

    expect(startMock).not.toHaveBeenCalled();
  });
});
