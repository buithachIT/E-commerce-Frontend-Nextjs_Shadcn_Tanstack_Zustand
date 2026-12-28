import { User } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { AccountMenu } from "@/features/auth/components/account-menu";
import { getSession } from "@/lib/session";

/** Account menu when signed in, otherwise a link to the sign-in page. */
export async function AccountNav() {
  const session = await getSession();
  return session ? <AccountMenu /> : <SignInLink />;
}

export function SignInLink() {
  return (
    <Link
      href={ROUTES.LOGIN}
      aria-label="Sign in"
      className={buttonVariants({ variant: "ghost", size: "icon-lg" })}
    >
      <User className="size-5" />
    </Link>
  );
}
