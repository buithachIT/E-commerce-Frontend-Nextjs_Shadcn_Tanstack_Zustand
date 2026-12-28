import type { Metadata } from "next";
import { Suspense } from "react";

import { getCategories } from "@/features/categories/api/get-categories";
import { ProductForm } from "@/features/products/components/product-form";

export const metadata: Metadata = {
  title: "New product",
};

export default function NewProductPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <h1 className="mb-6 text-xl font-bold">New product</h1>
      <Suspense>
        <NewProductForm />
      </Suspense>
    </main>
  );
}

async function NewProductForm() {
  return <ProductForm categories={await getCategories()} />;
}
