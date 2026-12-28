import { LockKeyhole } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { AuthPage } from "@/features/auth/components/auth-page";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <AuthPage
      title="Sign in"
      description={
        <p className="flex items-center justify-center gap-1 text-success">
          <LockKeyhole className="size-3.5" aria-hidden />
          Your data is protected.
        </p>
      }
    >
      <LoginForm />
      <div className="mt-6 flex justify-between text-sm">
        <Link href={ROUTES.FORGOT_PASSWORD} className="hover:underline">
          Forgot password?
        </Link>
        <Link href={ROUTES.REGISTER} className="font-bold hover:underline">
          Create an account
        </Link>
      </div>
    </AuthPage>
  );
}
