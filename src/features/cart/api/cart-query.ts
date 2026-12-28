import { queryOptions } from "@tanstack/react-query";

import type { CartItem } from "@/features/cart/types";
import { http } from "@/lib/http";

export const cartQuery = queryOptions({
  queryKey: ["cart"],
  queryFn: ({ signal }) => http<CartItem[]>("/api/cart", { signal }),
});
