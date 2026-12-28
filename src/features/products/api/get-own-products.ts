import "server-only";

import type { OwnProduct } from "@/features/products/types";
import { authBackend } from "@/lib/auth-backend";
import { nullIfSignedOut } from "@/lib/is-session-gone";

export function getOwnProducts() {
  return nullIfSignedOut(
    Promise.all([
      authBackend<OwnProduct[]>("/product/drafts/all"),
      authBackend<OwnProduct[]>("/product/published/all"),
    ]).then((lists) => lists.flat()),
  );
}
