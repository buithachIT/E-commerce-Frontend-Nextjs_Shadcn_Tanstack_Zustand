import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { SignInPrompt } from "@/components/sign-in-prompt";
import { getCategories } from "@/features/categories/api/get-categories";
import { getOwnProduct } from "@/features/products/api/get-product";
import { ProductForm } from "@/features/products/components/product-form";
import { isSessionGone } from "@/lib/is-session-gone";

type EditProductPageProps = PageProps<"/my-products/[id]/edit">;

export const metadata: Metadata = {
  title: "Edit product",
};

export default function EditProductPage({ params }: EditProductPageProps) {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <h1 className="mb-6 text-xl font-bold">Edit product</h1>
      <Suspense>
        <EditProductForm params={params} />
      </Suspense>
    </main>
  );
}

async function EditProductForm({
  params,
}: Pick<EditProductPageProps, "params">) {
  const result = await loadProduct((await params).id);
  if (result === "signed-out") {
    return <SignInPrompt message="Sign in to manage your products." />;
  }
  if (!result) notFound();
  return <ProductForm categories={await getCategories()} product={result} />;
}

async function loadProduct(id: string) {
  try {
    return await getOwnProduct(id);
  } catch (error) {
    if (isSessionGone(error)) return "signed-out";
    throw error;
  }
}
