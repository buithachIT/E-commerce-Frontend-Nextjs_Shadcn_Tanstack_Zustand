import NProgress from "nprogress";

NProgress.configure({ showSpinner: false });

export function onRouterTransitionStart(
  url: string,
  navigationType: "push" | "replace" | "traverse",
) {
  if (navigationType === "traverse") return;
  const { pathname, search } = new URL(url, window.location.href);
  // RouteProgress only ends the bar when the path or query changes.
  if (
    pathname !== window.location.pathname ||
    search !== window.location.search
  ) {
    NProgress.start();
  }
}
