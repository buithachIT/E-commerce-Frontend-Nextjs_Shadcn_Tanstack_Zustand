import type { Route } from "next";

const route = <T extends string>(path: Route<T>) => path;

/** Every page path in the app. Use a function for paths with parameters. */
export const ROUTES = {
  HOME: route("/"),
  LOGIN: route("/login"),
} as const;
