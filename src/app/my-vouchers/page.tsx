import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { SignInPrompt } from "@/components/sign-in-prompt";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { getVouchers } from "@/features/vouchers/api/get-vouchers";
import { VoucherList } from "@/features/vouchers/components/voucher-list";

export const metadata: Metadata = {
  title: "My vouchers",
};

export default function MyVouchersPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold">My vouchers</h1>
        <Link href={ROUTES.NEW_VOUCHER} className={buttonVariants()}>
          New voucher
        </Link>
      </div>
      <Suspense>
        <Vouchers />
      </Suspense>
    </main>
  );
}

async function Vouchers() {
  const vouchers = await getVouchers();
  if (!vouchers) {
    return <SignInPrompt message="Sign in to manage your vouchers." />;
  }
  return <VoucherList vouchers={vouchers} />;
}
