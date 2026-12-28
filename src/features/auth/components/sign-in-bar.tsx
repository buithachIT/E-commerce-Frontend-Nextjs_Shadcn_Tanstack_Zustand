import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { getSession } from "@/lib/session";

export async function SignInBar() {
  if (await getSession()) return null;

  return (
    <aside
      aria-label="Sign in"
      className="dark sticky bottom-4 z-10 mx-auto mt-8 flex w-full max-w-xl items-center justify-between gap-4 bg-background/85 px-4 py-3 text-foreground"
    >
      <p>Sign in and enjoy more!</p>
      <Link
        href={ROUTES.LOGIN}
        className={buttonVariants({ size: "lg", className: "rounded-none font-bold" })}
      >
        Sign in
      </Link>
    </aside>
  );
}
