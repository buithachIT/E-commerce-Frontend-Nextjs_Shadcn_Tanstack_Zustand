import type { Voucher } from "@/features/vouchers/types";
import { formatDate } from "@/lib/format-date";
import { formatPrice } from "@/lib/format-price";

export function VoucherList({ vouchers }: { vouchers: Voucher[] }) {
  if (vouchers.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        You have no vouchers yet.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {vouchers.map((voucher) => (
        <li key={voucher.id} className="space-y-1 border p-4 text-sm">
          <div className="flex justify-between gap-4 text-base font-bold">
            <h2 className="break-all">{voucher.discount_code}</h2>
            <p>{getDiscountLabel(voucher)}</p>
          </div>
          <p>{voucher.discount_name}</p>
          <p className="text-muted-foreground">
            {formatDate(voucher.discount_start_date)} –{" "}
            {formatDate(voucher.discount_end_date)}
          </p>
          <p className="text-muted-foreground">
            Used {voucher.discount_used_count} of{" "}
            {voucher.discount_max_uses || "unlimited"} · Minimum order{" "}
            {formatPrice(Number(voucher.discount_min_order_value))}
          </p>
        </li>
      ))}
    </ul>
  );
}

function getDiscountLabel({ discount_type, discount_value }: Voucher) {
  const value = Number(discount_value);
  return discount_type === "percentage" ? `-${value}%` : formatPrice(-value);
}
