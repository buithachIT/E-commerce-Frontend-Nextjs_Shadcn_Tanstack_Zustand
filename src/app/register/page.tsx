import type { Metadata } from "next";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { AuthPage } from "@/features/auth/components/auth-page";
import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata: Metadata = {
  title: "Create an account",
};

export default function RegisterPage() {
  return (
    <AuthPage title="Create an account">
      <RegisterForm />
      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link href={ROUTES.LOGIN} className="font-bold hover:underline">
          Sign in
        </Link>
      </p>
    </AuthPage>
  );
}
