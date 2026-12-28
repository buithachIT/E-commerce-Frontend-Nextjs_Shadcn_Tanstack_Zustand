"use client";

import { useMutation } from "@tanstack/react-query";
import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { ROUTES } from "@/constants/routes";
import { resendVerification, verifyEmail } from "@/features/auth/api/account-actions";
import { EmailRequestForm } from "@/features/auth/components/email-request-form";
import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";

export function VerifyEmail({ token }: { token?: string }) {
  const { mutate, data, isPending, isError } = useMutation({
    mutationFn: verifyEmail,
  });

  if (data?.success) {
    return (
      <div className="space-y-6 text-center">
        <p role="status">Your email is verified. You can sign in now.</p>
        <Link href={ROUTES.LOGIN} className={buttonVariants({ size: "lg" })}>
          Sign in
        </Link>
      </div>
    );
  }

  if (token && !data) {
    return (
      // A click is needed because mail scanners open links and would use up the token.
      <div className="space-y-4 text-center">
        <Button size="lg" disabled={isPending} onClick={() => mutate(token)}>
          {isPending ? "Please wait..." : "Verify my email"}
        </Button>
        {isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {data && <FieldError>{data.message}</FieldError>}
      <EmailRequestForm
        action={resendVerification}
        submitLabel="Send a new link"
      />
    </div>
  );
}
