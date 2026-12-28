"use server";

import type { NewVoucher } from "@/features/vouchers/types";
import { getVoucherError } from "@/features/vouchers/utils/get-voucher-error";
import { toActionResult, type ActionResult } from "@/lib/action-result";
import { authBackend } from "@/lib/auth-backend";

export async function createVoucher(voucher: NewVoucher): Promise<ActionResult> {
  const message = getVoucherError(voucher);
  if (message) return { success: false, message };

  return toActionResult(
    authBackend("/discount", {
      method: "POST",
      json: {
        name: voucher.name.trim(),
        code: voucher.code.trim(),
        type: voucher.type,
        value: voucher.value,
        max_value: voucher.maxValue,
        min_order_value: voucher.minOrderValue,
        max_uses: voucher.maxUses,
        max_uses_per_user: voucher.maxUsesPerUser,
        start_date: voucher.startDate,
        end_date: voucher.endDate,
        applies_to: "all",
      },
    }),
  );
}
