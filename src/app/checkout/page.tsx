import type { Metadata } from "next";
import { Suspense } from "react";

import { SignInPrompt } from "@/components/sign-in-prompt";
import { getCart } from "@/features/cart/api/get-cart";
import { CheckoutForm } from "@/features/cart/components/checkout-form";
import { nullIfSignedOut } from "@/lib/is-session-gone";

export const metadata: Metadata = {
  title: "Checkout",
};

export default function CheckoutPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-xl font-bold">Checkout</h1>
      <Suspense>
        <CheckoutContent />
      </Suspense>
    </main>
  );
}

async function CheckoutContent() {
  const items = await nullIfSignedOut(getCart());
  if (!items) return <SignInPrompt message="Sign in to check out." />;
  if (items.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        Your cart is empty.
      </p>
    );
  }
  return <CheckoutForm items={items} />;
}
