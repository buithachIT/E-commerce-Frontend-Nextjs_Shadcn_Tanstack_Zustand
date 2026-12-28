import type { Metadata } from "next";

import { forgotPassword } from "@/features/auth/api/account-actions";
import { AuthPage } from "@/features/auth/components/auth-page";
import { EmailRequestForm } from "@/features/auth/components/email-request-form";

export const metadata: Metadata = {
  title: "Forgot password",
};

export default function ForgotPasswordPage() {
  return (
    <AuthPage
      title="Forgot password"
      description="Enter your email to get a link to reset your password."
    >
      <EmailRequestForm action={forgotPassword} submitLabel="Send link" />
    </AuthPage>
  );
}
