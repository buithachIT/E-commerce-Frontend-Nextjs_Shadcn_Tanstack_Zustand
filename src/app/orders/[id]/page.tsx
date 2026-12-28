import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { SignInPrompt } from "@/components/sign-in-prompt";
import { ROUTES } from "@/constants/routes";
import { getOrder } from "@/features/orders/api/get-orders";
import { cancelOrder } from "@/features/orders/api/order-actions";
import { CancelOrderButton } from "@/features/orders/components/cancel-order-button";
import { OrderCard } from "@/features/orders/components/order-card";
import { OrderDelivery } from "@/features/orders/components/order-delivery";
import { signedOutIfGone } from "@/lib/is-session-gone";

type OrderPageProps = PageProps<"/orders/[id]">;

export const metadata: Metadata = {
  title: "Order details",
};

export default function OrderPage({ params }: OrderPageProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <Link
        href={ROUTES.ORDERS}
        className="mb-4 inline-block text-sm text-muted-foreground hover:underline"
      >
        My orders
      </Link>
      <h1 className="mb-6 text-xl font-bold">Order details</h1>
      <Suspense>
        <OrderContent params={params} />
      </Suspense>
    </main>
  );
}

async function OrderContent({ params }: Pick<OrderPageProps, "params">) {
  const order = await signedOutIfGone(getOrder((await params).id));
  if (order === "signed-out") {
    return <SignInPrompt message="Sign in to see your orders." />;
  }
  if (!order) notFound();

  return (
    <OrderCard order={order} title={order.shop_name}>
      <OrderDelivery order={order} />
      {order.order_status === "pending" && (
        <div className="mt-4 flex justify-end">
          <CancelOrderButton action={cancelOrder.bind(null, order.id)} />
        </div>
      )}
    </OrderCard>
  );
}
