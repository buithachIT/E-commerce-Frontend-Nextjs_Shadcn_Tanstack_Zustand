import type { Route } from "next";

const route = <T extends string>(path: Route<T>) => path;

export const ROUTES = {
  HOME: route("/"),
  LOGIN: route("/login"),
  SEARCH: route("/search"),
  CART: route("/cart"),
  REGISTER: route("/register"),
  VERIFY_EMAIL: route("/verify-email"),
  FORGOT_PASSWORD: route("/forgot-password"),
  RESET_PASSWORD: route("/reset-password"),
} as const;

export const SEARCH_QUERY_PARAM = "q";
