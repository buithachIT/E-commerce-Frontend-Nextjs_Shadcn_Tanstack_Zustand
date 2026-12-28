import "server-only";

import type { Voucher } from "@/features/vouchers/types";
import { authBackend } from "@/lib/auth-backend";
import { nullIfSignedOut } from "@/lib/is-session-gone";

export function getVouchers() {
  return nullIfSignedOut(authBackend<Voucher[]>("/discount"));
}
