import type { VOUCHER_TYPES } from "@/features/vouchers/constants";

export type VoucherType = keyof typeof VOUCHER_TYPES;

export type Voucher = {
  id: number;
  discount_name: string;
  discount_code: string;
  discount_type: VoucherType;
  discount_value: string;
  discount_min_order_value: string;
  discount_max_uses: number;
  discount_used_count: number;
  discount_start_date: string;
  discount_end_date: string;
};

export type NewVoucher = {
  name: string;
  code: string;
  type: VoucherType;
  value: number;
  maxValue: number;
  minOrderValue: number;
  maxUses: number;
  maxUsesPerUser: number;
  startDate: string;
  endDate: string;
};
