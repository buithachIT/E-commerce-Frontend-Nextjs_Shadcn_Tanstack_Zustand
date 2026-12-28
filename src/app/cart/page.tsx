import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-16 text-center">
      <h1 className="text-xl font-bold">Cart</h1>
      <p className="mt-2 text-muted-foreground">The cart is coming soon.</p>
    </main>
  );
}
