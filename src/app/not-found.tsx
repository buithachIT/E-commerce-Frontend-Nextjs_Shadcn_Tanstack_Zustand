import type { Metadata } from "next";
import Link from "next/link";

import { StatusPage } from "@/components/status-page";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFoundPage() {
  return (
    <StatusPage
      title="Page not found"
      message="This page does not exist or has been moved."
    >
      <Link href={ROUTES.HOME} className={buttonVariants({ size: "lg" })}>
        Go to home page
      </Link>
    </StatusPage>
  );
}
