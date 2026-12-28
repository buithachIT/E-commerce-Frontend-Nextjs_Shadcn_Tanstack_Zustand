import type { Route } from "next";

const route = <T extends string>(path: Route<T>) => path;

export const ROUTES = {
  HOME: route("/"),
  LOGIN: route("/login"),
  SEARCH: route("/search"),
  CART: route("/cart"),
  CATEGORY: (slug: string) => route(`/category/${slug}`),
  REGISTER: route("/register"),
  VERIFY_EMAIL: route("/verify-email"),
  FORGOT_PASSWORD: route("/forgot-password"),
  RESET_PASSWORD: route("/reset-password"),
  MY_PRODUCTS: route("/my-products"),
  NEW_PRODUCT: route("/my-products/new"),
} as const;

export const SEARCH_QUERY_PARAM = "q";
export const PAGE_QUERY_PARAM = "page";
