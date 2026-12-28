import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ROUTES } from "@/constants/routes";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import { getProduct } from "@/features/products/api/get-product";
import { ProductDetailView } from "@/features/products/components/product-detail";

type ProductPageProps = PageProps<"/product/[id]">;

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const product = await getProduct((await params).id);
  return { title: product?.product_name ?? "Page not found" };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <Suspense>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}

async function ProductContent({ params }: Pick<ProductPageProps, "params">) {
  const product = await getProduct((await params).id);
  if (!product) notFound();

  return (
    <>
      {product.category_slug && (
        <Link
          href={ROUTES.CATEGORY(product.category_slug)}
          className="mb-4 inline-block text-sm text-muted-foreground hover:underline"
        >
          {product.category_name}
        </Link>
      )}
      <ProductDetailView
        product={product}
        action={<AddToCartButton productId={product.id} />}
      />
    </>
  );
}
