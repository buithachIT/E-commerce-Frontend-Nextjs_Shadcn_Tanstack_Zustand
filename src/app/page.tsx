import { Suspense } from "react";

import { PageLinks } from "@/components/page-links";
import { productsConfig } from "@/config/products";
import { siteConfig } from "@/config/site";
import { PAGE_QUERY_PARAM, ROUTES } from "@/constants/routes";
import { SignInBar } from "@/features/auth/components/sign-in-bar";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import { getCategories } from "@/features/categories/api/get-categories";
import { CategoryList } from "@/features/categories/components/category-list";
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
          <HomeContent searchParams={searchParams} />
        </Suspense>
        <Suspense>
          <SignInBar />
        </Suspense>
      </div>
    </main>
  );
}

async function HomeContent({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  const page = parsePage(getSearchParam(await searchParams, PAGE_QUERY_PARAM));
  const [products, categories] = await Promise.all([
    getProducts({ page }),
    getCategories(),
  ]);

  return (
    <>
      {page === 1 && (
        <div className="space-y-8">
          {products.length >= productsConfig.bannerSize && (
            <NewArrivalsBanner
              products={products.slice(0, productsConfig.bannerSize)}
            />
          )}
          <CategoryList categories={categories} />
        </div>
      )}
      <h2 className="my-6 text-xl font-bold">All products</h2>
      <ProductGrid
        products={products}
        renderAction={({ id }) => <AddToCartButton productId={id} />}
      />
      <PageLinks
        pathname={ROUTES.HOME}
        page={page}
        hasNextPage={products.length === productsConfig.pageSize}
      />
    </>
  );
}
