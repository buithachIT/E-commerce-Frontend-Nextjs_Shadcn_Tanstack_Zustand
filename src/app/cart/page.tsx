import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";
import { Suspense } from "react";

import { SignInPrompt } from "@/components/sign-in-prompt";
import { cartQuery } from "@/features/cart/api/cart-query";
import { getCart } from "@/features/cart/api/get-cart";
import { CartView } from "@/features/cart/components/cart-view";
import { getQueryClient } from "@/lib/get-query-client";
import { nullIfSignedOut } from "@/lib/is-session-gone";

export const metadata: Metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="mb-4 text-xl font-bold">Cart</h1>
      <Suspense>
        <CartContent />
      </Suspense>
    </main>
  );
}

async function CartContent() {
  const items = await nullIfSignedOut(getCart());
  if (!items) return <SignInPrompt message="Sign in to see your cart." />;

  const queryClient = getQueryClient();
  queryClient.setQueryData(cartQuery.queryKey, items);
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CartView initialItems={items} />
    </HydrationBoundary>
  );
}
