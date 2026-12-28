"use client";

import { useQuery } from "@tanstack/react-query";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { cartQuery } from "@/features/cart/api/cart-query";
import { getCartSummary } from "@/features/cart/utils/get-cart-summary";
import { useIsHydrated } from "@/hooks/use-is-hydrated";

export function CartLink({ isSignedIn }: { isSignedIn: boolean }) {
  const { data } = useQuery({ ...cartQuery, enabled: isSignedIn });
  // The cart page can fill the cache before this link hydrates.
  const isHydrated = useIsHydrated();
  const count = isHydrated && isSignedIn && data ? getCartSummary(data).quantity : 0;

  return (
    <Link
      href={ROUTES.CART}
      aria-label={count > 0 ? `Cart, ${count} items` : "Cart"}
      className={buttonVariants({
        variant: "ghost",
        size: "lg",
        className: "gap-1 px-2",
      })}
    >
      <ShoppingCart className="size-6" />
      <span className="font-bold">{count}</span>
    </Link>
  );
}
