import type { Metadata } from "next";

import { ProductForm } from "@/features/products/components/product-form";

export const metadata: Metadata = {
  title: "New product",
};

export default function NewProductPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <h1 className="mb-6 text-xl font-bold">New product</h1>
      <ProductForm />
    </main>
  );
}
