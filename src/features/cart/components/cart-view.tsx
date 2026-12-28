"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { ROUTES } from "@/constants/routes";
import { clearCart } from "@/features/cart/api/cart-actions";
import { cartQuery } from "@/features/cart/api/cart-query";
import { CartItemRow } from "@/features/cart/components/cart-item-row";
import { useCartMutation } from "@/features/cart/hooks/use-cart-mutation";
import type { CartItem } from "@/features/cart/types";
import { getCartSummary } from "@/features/cart/utils/get-cart-summary";
import { formatPrice } from "@/lib/format-price";

export function CartView({ initialItems }: { initialItems: CartItem[] }) {
  // The header can start this query before the server data reaches the cache.
  const { data: items = initialItems } = useQuery(cartQuery);
  const clear = useCartMutation(clearCart);

  if (items.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        Your cart is empty.
      </p>
    );
  }

  return (
    <>
      <ul className="divide-y border-y">
        {items.map((item) => (
          <CartItemRow key={item.product_id} item={item} />
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between">
        <Button variant="link" disabled={clear.isPending} onClick={clear.mutate}>
          Clear cart
        </Button>
        <p className="text-lg font-bold">
          Total: {formatPrice(getCartSummary(items).total)}
        </p>
      </div>
      <Link
        href={ROUTES.CHECKOUT}
        className={buttonVariants({
          className: "mt-4 h-11 w-full rounded-none font-bold uppercase",
        })}
      >
        Checkout
      </Link>
      {clear.errorMessage && <FieldError>{clear.errorMessage}</FieldError>}
    </>
  );
}
