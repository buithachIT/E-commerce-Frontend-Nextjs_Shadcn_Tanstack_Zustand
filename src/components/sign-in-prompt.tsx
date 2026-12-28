import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export function SignInPrompt({ message }: { message: string }) {
  return (
    <div className="py-12 text-center">
      <p className="mb-4 text-muted-foreground">{message}</p>
      <Link href={ROUTES.LOGIN} className={buttonVariants({ size: "lg" })}>
        Sign in
      </Link>
    </div>
  );
}
