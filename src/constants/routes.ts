import type { Route } from "next";

const route = <T extends string>(path: Route<T>) => path;

/** Every page path in the app. Use a function for paths with parameters. */
export const ROUTES = {
  HOME: route("/"),
  LOGIN: route("/login"),
  SEARCH: route("/search"),
  CART: route("/cart"),
} as const;

/** Search text in the URL: `/search?q=shoes`. */
export const SEARCH_QUERY_PARAM = "q";
