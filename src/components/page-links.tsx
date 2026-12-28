import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { PAGE_QUERY_PARAM } from "@/constants/routes";

type PageLinksProps = {
  pathname: string;
  query?: Record<string, string>;
  page: number;
  hasNextPage: boolean;
};

export function PageLinks({
  pathname,
  query,
  page,
  hasNextPage,
}: PageLinksProps) {
  const className = buttonVariants({ variant: "outline" });
  const getHref = (target: number) => ({
    pathname,
    query: { ...query, [PAGE_QUERY_PARAM]: target },
  });

  return (
    <nav aria-label="Pages" className="mt-8 flex justify-center gap-4">
      {page > 1 && (
        <Link href={getHref(page - 1)} className={className}>
          Previous
        </Link>
      )}
      {hasNextPage && (
        <Link href={getHref(page + 1)} className={className}>
          Next
        </Link>
      )}
    </nav>
  );
}
