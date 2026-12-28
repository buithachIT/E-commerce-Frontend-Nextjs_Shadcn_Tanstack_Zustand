"use client";

import Link from "next/link";

import { StatusPage } from "@/components/status-page";
import { Button, buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <StatusPage
      title="Something went wrong"
      message="We could not load this page. Please try again."
    >
      <Button size="lg" onClick={() => retry()}>
        Try again
      </Button>
      <Link
        href={ROUTES.HOME}
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        Go to home page
      </Link>
    </StatusPage>
  );
}
