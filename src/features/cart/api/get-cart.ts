import "server-only";

import type { CartItem } from "@/features/cart/types";
import { authBackend } from "@/lib/auth-backend";

export function getCart() {
  return authBackend<CartItem[]>("/cart");
}
