import {
  AMOUNT_MAX,
  PERCENTAGE_MAX,
  USES_MAX,
  VOUCHER_TYPES,
} from "@/features/vouchers/constants";
import type { NewVoucher } from "@/features/vouchers/types";

const isInRange = (value: number, max: number) => value >= 0 && value <= max;

// The backend does not check most of these fields.
export function getVoucherError(voucher: NewVoucher): string | undefined {
  if (!voucher.name.trim()) return "Name is required.";
  if (!voucher.code.trim()) return "Code is required.";
  if (!Object.hasOwn(VOUCHER_TYPES, voucher.type)) {
    return "Voucher type is not valid.";
  }
  const valueMax = voucher.type === "percentage" ? PERCENTAGE_MAX : AMOUNT_MAX;
  if (!(voucher.value > 0 && voucher.value <= valueMax)) {
    return "Discount is not valid.";
  }
  if (
    !isInRange(voucher.maxValue, AMOUNT_MAX) ||
    !isInRange(voucher.minOrderValue, AMOUNT_MAX)
  ) {
    return "Amount is not valid.";
  }
  const uses = [voucher.maxUses, voucher.maxUsesPerUser];
  if (!uses.every((n) => Number.isInteger(n) && isInRange(n, USES_MAX))) {
    return "Number of uses is not valid.";
  }
  const start = Date.parse(voucher.startDate);
  const end = Date.parse(voucher.endDate);
  if (Number.isNaN(start) || Number.isNaN(end)) return "Dates are not valid.";
  if (end <= start) return "The end date must be after the start date.";
  if (end <= Date.now()) return "The end date must be in the future.";
  return undefined;
}
