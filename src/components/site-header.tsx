import { Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { ROUTES, SEARCH_QUERY_PARAM } from "@/constants/routes";

const NAV_LINKS = [
  { href: ROUTES.HOME, label: "New in" },
  { href: ROUTES.MY_PRODUCTS, label: "My products" },
  { href: ROUTES.NEW_PRODUCT, label: "Sell a product" },
] as const;

type SiteHeaderProps = {
  account: ReactNode;
  cart: ReactNode;
};

export function SiteHeader({ account, cart }: SiteHeaderProps) {
  return (
    <header className="dark bg-background text-foreground">
      <div className="mx-auto w-full max-w-7xl px-4 pt-3 pb-2">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 md:gap-x-6 md:grid-cols-[1fr_minmax(0,28rem)_1fr]">
          <Link
            href={ROUTES.HOME}
            className="justify-self-start text-xl font-extrabold tracking-wider uppercase md:text-3xl md:tracking-[0.15em]"
          >
            {siteConfig.name}
          </Link>

          <Form
            action={ROUTES.SEARCH}
            role="search"
            className="order-last col-span-2 flex rounded-md bg-foreground p-0.5 focus-within:ring-3 focus-within:ring-ring md:order-none md:col-span-1"
          >
            <Input
              type="search"
              name={SEARCH_QUERY_PARAM}
              aria-label="Search products"
              placeholder="Search products"
              required
              className="h-9 border-0 px-3 text-background focus-visible:ring-0 dark:bg-transparent"
            />
            <Button
              type="submit"
              aria-label="Search"
              className="h-9 w-12 rounded-sm bg-background text-foreground hover:bg-background/80"
            >
              <Search className="size-5" />
            </Button>
          </Form>

          <div className="flex items-center justify-self-end">
            {account}
            {cart}
          </div>
        </div>

        <nav aria-label="Main" className="mt-2 overflow-x-auto">
          <ul className="flex gap-6 whitespace-nowrap">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block py-1.5 text-sm font-medium hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
