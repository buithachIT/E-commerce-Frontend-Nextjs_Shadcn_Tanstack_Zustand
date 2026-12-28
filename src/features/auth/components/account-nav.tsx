import { User } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { getCurrentAccount } from "@/features/auth/api/get-current-account";
import { AccountMenu } from "@/features/auth/components/account-menu";

export async function AccountNav() {
  const account = await getCurrentAccount();
  return account ? <AccountMenu profile={account.profile} /> : <SignInLink />;
}

export function SignInLink() {
  return (
    <Link
      href={ROUTES.LOGIN}
      aria-label="Sign in"
      className={buttonVariants({ variant: "ghost", size: "icon-lg" })}
    >
      <User className="size-6" />
    </Link>
  );
}
