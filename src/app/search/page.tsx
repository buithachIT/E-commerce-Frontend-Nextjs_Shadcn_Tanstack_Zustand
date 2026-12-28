import type { Metadata } from "next";
import { Suspense } from "react";

import { SEARCH_QUERY_PARAM } from "@/constants/routes";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import { searchProducts } from "@/features/products/api/get-products";
import { ProductGrid } from "@/features/products/components/product-grid";
import { getSearchParam } from "@/lib/get-search-param";

export const metadata: Metadata = {
  title: "Search",
};

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <Suspense fallback={<h1 className="text-xl font-bold">Search</h1>}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function SearchResults({
  searchParams,
}: Pick<PageProps<"/search">, "searchParams">) {
  const text = getSearchParam(await searchParams, SEARCH_QUERY_PARAM)?.trim();
  if (!text) return <h1 className="text-xl font-bold">Search</h1>;

  const products = await searchProducts(text);
  return (
    <>
      <h1 className="mb-6 text-xl font-bold break-words">
        Results for “{text}”
      </h1>
      {products.length === 0 && (
        <p className="text-muted-foreground">No products match your search.</p>
      )}
      <ProductGrid
        products={products}
        renderAction={({ id }) => <AddToCartButton productId={id} />}
      />
    </>
  );
}
