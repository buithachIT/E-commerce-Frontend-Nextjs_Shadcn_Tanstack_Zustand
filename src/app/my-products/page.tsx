import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { SignInPrompt } from "@/components/sign-in-prompt";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { getOwnProducts } from "@/features/products/api/get-own-products";
import { ProductGrid } from "@/features/products/components/product-grid";
import { PublishButton } from "@/features/products/components/publish-button";

export const metadata: Metadata = {
  title: "My products",
};

export default function MyProductsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold">My products</h1>
        <Link href={ROUTES.NEW_PRODUCT} className={buttonVariants()}>
          New product
        </Link>
      </div>
      <Suspense>
        <OwnProducts />
      </Suspense>
    </main>
  );
}

async function OwnProducts() {
  const products = await getOwnProducts();
  if (!products) {
    return <SignInPrompt message="Sign in to manage your products." />;
  }
  if (products.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        You have no products yet.
      </p>
    );
  }

  return (
    <ProductGrid
      products={products}
      renderAction={({ id, is_published, product_quantity }) => (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            {is_published ? "Published" : "Draft"} · {product_quantity} in stock
          </p>
          <PublishButton productId={id} isPublished={is_published} />
        </div>
      )}
    />
  );
}
