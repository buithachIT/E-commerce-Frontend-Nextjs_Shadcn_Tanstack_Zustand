import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { PageLinks } from "@/components/page-links";
import { SignInPrompt } from "@/components/sign-in-prompt";
import { buttonVariants } from "@/components/ui/button";
import { ordersConfig } from "@/config/orders";
import { PAGE_QUERY_PARAM, ROUTES } from "@/constants/routes";
import { getOrders } from "@/features/orders/api/get-orders";
import { OrderCard } from "@/features/orders/components/order-card";
import { OrderList } from "@/features/orders/components/order-list";
import { getSearchParam } from "@/lib/get-search-param";
import { parsePage } from "@/lib/parse-page";

export const metadata: Metadata = {
  title: "My orders",
};

export default function OrdersPage({ searchParams }: PageProps<"/orders">) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-xl font-bold">My orders</h1>
      <Suspense>
        <Orders searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Orders({
  searchParams,
}: Pick<PageProps<"/orders">, "searchParams">) {
  const page = parsePage(getSearchParam(await searchParams, PAGE_QUERY_PARAM));
  const orders = await getOrders(page);
  if (!orders) return <SignInPrompt message="Sign in to see your orders." />;

  return (
    <>
      <OrderList
        orders={orders}
        renderOrder={(order) => (
          <OrderCard order={order} title={order.shop_name}>
            <div className="mt-4 flex justify-end">
              <Link
                href={ROUTES.ORDER(order.id)}
                className={buttonVariants({ variant: "outline" })}
              >
                View details
              </Link>
            </div>
          </OrderCard>
        )}
      />
      <PageLinks
        pathname={ROUTES.ORDERS}
        page={page}
        hasNextPage={orders.length === ordersConfig.pageSize}
      />
    </>
  );
}
