import type { Metadata } from "next";

import { VoucherForm } from "@/features/vouchers/components/voucher-form";

export const metadata: Metadata = {
  title: "New voucher",
};

export default function NewVoucherPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <h1 className="mb-6 text-xl font-bold">New voucher</h1>
      <VoucherForm />
    </main>
  );
}
