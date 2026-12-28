"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { SubmitButton } from "@/components/submit-button";
import { TextField } from "@/components/text-field";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { ROUTES } from "@/constants/routes";
import { cartQuery } from "@/features/cart/api/cart-query";
import { placeOrder, reviewCheckout } from "@/features/cart/api/checkout-actions";
import { VoucherField } from "@/features/cart/components/voucher-field";
import { SHIPPING_FIELDS } from "@/features/cart/constants";
import type {
  CartItem,
  CheckoutTotals,
  ShippingAddress,
  VoucherCodes,
} from "@/features/cart/types";
import {
  buildCheckoutRequest,
  groupByShop,
} from "@/features/cart/utils/build-checkout-request";
import { getCartSummary } from "@/features/cart/utils/get-cart-summary";
import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";
import { formatPrice } from "@/lib/format-price";

export function CheckoutForm({ items }: { items: CartItem[] }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [vouchers, setVouchers] = useState<VoucherCodes>({});
  const [totals, setTotals] = useState<CheckoutTotals>(() => {
    const { total } = getCartSummary(items);
    return { totalPrice: total, totalDiscount: 0, totalCheckout: total };
  });

  const review = useMutation({
    mutationFn: ({ vouchers: codes }: { shopId: number; vouchers: VoucherCodes }) =>
      reviewCheckout(buildCheckoutRequest(items, codes)),
    onSuccess: (result, variables) => {
      if (!result.success) return;
      setVouchers(variables.vouchers);
      setTotals(result.data);
    },
  });

  const order = useMutation({
    mutationFn: (address: ShippingAddress) =>
      placeOrder(
        buildCheckoutRequest(items, vouchers),
        address,
        totals.totalCheckout,
      ),
    onSuccess: (result) => {
      if (!result.success) return;
      router.push(ROUTES.ORDERS);
      return queryClient.invalidateQueries({ queryKey: cartQuery.queryKey });
    },
  });

  const isOrdered = order.data?.success === true;
  const isBusy = review.isPending || order.isPending || isOrdered;
  const shops = groupByShop(items);

  function getVoucherError(shopId: number) {
    if (review.variables?.shopId !== shopId) return undefined;
    if (review.isError) return GENERIC_ERROR_MESSAGE;
    return review.data?.success === false ? review.data.message : undefined;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isBusy) return;
    const formData = new FormData(event.currentTarget);
    const getText = (name: keyof ShippingAddress) => String(formData.get(name));
    order.mutate({
      name: getText("name"),
      phone: getText("phone"),
      address: getText("address"),
    });
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-6">
        {shops.map(({ shopId, items: shopItems }, index) => (
          <section key={shopId} className="space-y-3 border p-4">
            <h2 className="font-bold">
              Package {index + 1} of {shops.length}
            </h2>
            <ul className="space-y-2 text-sm">
              {shopItems.map((item) => (
                <li key={item.product_id} className="flex justify-between gap-4">
                  <span>
                    {item.product_name} × {item.quantity}
                  </span>
                  <span>
                    {formatPrice(Number(item.product_price) * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <VoucherField
              appliedCode={vouchers[shopId]}
              errorMessage={getVoucherError(shopId)}
              disabled={isBusy}
              onApply={(code) =>
                review.mutate({
                  shopId,
                  vouchers: { ...vouchers, [shopId]: code },
                })
              }
            />
          </section>
        ))}
      </div>

      <form method="post" onSubmit={handleSubmit}>
        <FieldGroup>
          {Object.entries(SHIPPING_FIELDS).map(([name, props]) => (
            <TextField key={name} name={name} required {...props} />
          ))}
          <dl className="space-y-1 border-t pt-4">
            <div className="flex justify-between text-sm">
              <dt>Subtotal</dt>
              <dd>{formatPrice(totals.totalPrice)}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt>Discount</dt>
              <dd>{formatPrice(-totals.totalDiscount)}</dd>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <dt>Total</dt>
              <dd>{formatPrice(totals.totalCheckout)}</dd>
            </div>
          </dl>
          <p className="text-sm text-muted-foreground">
            Payment method: cash on delivery
          </p>
          {order.isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
          {order.data?.success === false && (
            <FieldError>{order.data.message}</FieldError>
          )}
          <SubmitButton isPending={isBusy}>Place order</SubmitButton>
        </FieldGroup>
      </form>
    </div>
  );
}
