import { LockKeyhole } from "lucide-react";
import type { Metadata } from "next";

import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-16">
      <div className="mb-8 text-center">
        <h1 className="text-xl font-bold">Sign in</h1>
        <p className="mt-1 flex items-center justify-center gap-1 text-sm text-success">
          <LockKeyhole className="size-3.5" aria-hidden />
          Your data is protected.
        </p>
      </div>
      <LoginForm />
    </main>
  );
}
