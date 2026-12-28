import type { Metadata } from "next";
import { Suspense } from "react";

import { PageLinks } from "@/components/page-links";
import { SignInPrompt } from "@/components/sign-in-prompt";
import { ordersConfig } from "@/config/orders";
import {
  PAGE_QUERY_PARAM,
  ROUTES,
  STATUS_QUERY_PARAM,
} from "@/constants/routes";
import { getShopOrders } from "@/features/orders/api/get-orders";
import { OrderCard } from "@/features/orders/components/order-card";
import { OrderDelivery } from "@/features/orders/components/order-delivery";
import { OrderList } from "@/features/orders/components/order-list";
import { OrderStatusFilter } from "@/features/orders/components/order-status-filter";
import { ShopOrderActions } from "@/features/orders/components/shop-order-actions";
import { parseOrderStatus } from "@/features/orders/utils/parse-order-status";
import { getSearchParam } from "@/lib/get-search-param";
import { parsePage } from "@/lib/parse-page";

export const metadata: Metadata = {
  title: "Shop orders",
};

export default function ShopOrdersPage({
  searchParams,
}: PageProps<"/shop-orders">) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-xl font-bold">Shop orders</h1>
      <Suspense>
        <ShopOrders searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ShopOrders({
  searchParams,
}: Pick<PageProps<"/shop-orders">, "searchParams">) {
  const params = await searchParams;
  const page = parsePage(getSearchParam(params, PAGE_QUERY_PARAM));
  const status = parseOrderStatus(getSearchParam(params, STATUS_QUERY_PARAM));
  const orders = await getShopOrders(page, status);
  if (!orders) {
    return <SignInPrompt message="Sign in to manage your shop's orders." />;
  }

  return (
    <>
      <OrderStatusFilter current={status} />
      <OrderList
        orders={orders}
        renderOrder={(order) => (
          <OrderCard order={order} title={order.buyer_name}>
            <OrderDelivery order={order} />
            <ShopOrderActions order={order} />
          </OrderCard>
        )}
      />
      <PageLinks
        pathname={ROUTES.SHOP_ORDERS}
        query={status && { [STATUS_QUERY_PARAM]: status }}
        page={page}
        hasNextPage={orders.length === ordersConfig.pageSize}
      />
    </>
  );
}
