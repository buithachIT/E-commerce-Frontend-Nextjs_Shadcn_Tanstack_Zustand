import Link from "next/link";
import { Suspense } from "react";

import { buttonVariants } from "@/components/ui/button";
import { productsConfig } from "@/config/products";
import { siteConfig } from "@/config/site";
import { PAGE_QUERY_PARAM, ROUTES } from "@/constants/routes";
import { SignInBar } from "@/features/auth/components/sign-in-bar";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import { getProducts } from "@/features/products/api/get-products";
import { NewArrivalsBanner } from "@/features/products/components/new-arrivals-banner";
import { ProductGrid } from "@/features/products/components/product-grid";
import { getSearchParam } from "@/lib/get-search-param";
import { parsePage } from "@/lib/parse-page";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="flex-1 bg-muted">
      <div className="mx-auto w-full max-w-7xl px-4 py-4">
        <h1 className="sr-only">{siteConfig.name}</h1>
        <Suspense>
          <ProductList searchParams={searchParams} />
        </Suspense>
        <Suspense>
          <SignInBar />
        </Suspense>
      </div>
    </main>
  );
}

async function ProductList({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  const page = parsePage(getSearchParam(await searchParams, PAGE_QUERY_PARAM));
  const products = await getProducts(page);
  const hasNextPage = products.length === productsConfig.pageSize;
  const getHref = (target: number) => ({
    pathname: ROUTES.HOME,
    query: { [PAGE_QUERY_PARAM]: target },
  });

  return (
    <>
      {page === 1 && products.length >= productsConfig.bannerSize && (
        <NewArrivalsBanner
          products={products.slice(0, productsConfig.bannerSize)}
        />
      )}
      <h2 className="my-6 text-xl font-bold">All products</h2>
      {products.length === 0 && (
        <p className="py-12 text-center text-muted-foreground">
          No products to show.
        </p>
      )}
      <ProductGrid
        products={products}
        renderAction={({ id }) => <AddToCartButton productId={id} />}
      />
      <nav aria-label="Pages" className="mt-8 flex justify-center gap-4">
        {page > 1 && (
          <Link
            href={getHref(page - 1)}
            className={buttonVariants({ variant: "outline" })}
          >
            Previous
          </Link>
        )}
        {hasNextPage && (
          <Link
            href={getHref(page + 1)}
            className={buttonVariants({ variant: "outline" })}
          >
            Next
          </Link>
        )}
      </nav>
    </>
  );
}
