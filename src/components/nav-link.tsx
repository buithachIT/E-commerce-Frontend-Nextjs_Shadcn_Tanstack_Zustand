import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

type NavLinkProps<T extends string> = {
  href: Route<T>;
  children: ReactNode;
};

export function NavLink<T extends string>({
  href,
  children,
}: NavLinkProps<T>) {
  return (
    <li>
      <Link
        href={href}
        className="block py-1.5 text-sm font-medium hover:underline"
      >
        {children}
      </Link>
    </li>
  );
}
