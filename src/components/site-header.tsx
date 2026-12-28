import { Search, ShoppingCart } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import type { ReactNode } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { ROUTES, SEARCH_QUERY_PARAM } from "@/constants/routes";

type SiteHeaderProps = {
  /** Account link or menu. Passed in because it belongs to the auth feature. */
  account: ReactNode;
};

export function SiteHeader({ account }: SiteHeaderProps) {
  return (
    <header className="border-b">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 px-4 py-3 md:grid-cols-[1fr_minmax(0,32rem)_1fr]">
        <Link
          href={ROUTES.HOME}
          className="justify-self-start text-2xl font-extrabold tracking-wide"
        >
          {siteConfig.name}
        </Link>

        <Form
          action={ROUTES.SEARCH}
          role="search"
          className="order-last col-span-2 flex md:order-none md:col-span-1"
        >
          <Input
            type="search"
            name={SEARCH_QUERY_PARAM}
            aria-label="Search products"
            placeholder="Search products"
            required
            className="h-10 rounded-none border-primary px-3"
          />
          <Button
            type="submit"
            aria-label="Search"
            className="h-10 w-11 rounded-none"
          >
            <Search className="size-5" />
          </Button>
        </Form>

        <nav aria-label="Account and cart" className="flex justify-self-end">
          {account}
          <Link
            href={ROUTES.CART}
            aria-label="Cart"
            className={buttonVariants({ variant: "ghost", size: "icon-lg" })}
          >
            <ShoppingCart className="size-5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
