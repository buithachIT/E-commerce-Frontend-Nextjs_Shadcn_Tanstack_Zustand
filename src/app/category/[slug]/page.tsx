import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageLinks } from "@/components/page-links";
import { productsConfig } from "@/config/products";
import { PAGE_QUERY_PARAM, ROUTES } from "@/constants/routes";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import { getCategories } from "@/features/categories/api/get-categories";
import { getProducts } from "@/features/products/api/get-products";
import { ProductGrid } from "@/features/products/components/product-grid";
import { getSearchParam } from "@/lib/get-search-param";
import { parsePage } from "@/lib/parse-page";

type CategoryPageProps = PageProps<"/category/[slug]">;

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const category = await findCategory((await params).slug);
  return { title: category?.category_name ?? "Page not found" };
}

export default function CategoryPage(props: CategoryPageProps) {
  return (
    <main className="flex-1 bg-muted">
      <div className="mx-auto w-full max-w-7xl px-4 py-8">
        <Suspense>
          <CategoryProducts {...props} />
        </Suspense>
      </div>
    </main>
  );
}

async function CategoryProducts({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const category = await findCategory(slug);
  if (!category) notFound();

  const page = parsePage(getSearchParam(await searchParams, PAGE_QUERY_PARAM));
  const products = await getProducts({ page, category: slug });
  return (
    <>
      <h1 className="mb-6 text-xl font-bold">{category.category_name}</h1>
      <ProductGrid
        products={products}
        renderAction={({ id }) => <AddToCartButton productId={id} />}
      />
      <PageLinks
        pathname={ROUTES.CATEGORY(slug)}
        page={page}
        hasNextPage={products.length === productsConfig.pageSize}
      />
    </>
  );
}

async function findCategory(slug: string) {
  const categories = await getCategories();
  return categories.find(({ category_slug }) => category_slug === slug);
}
