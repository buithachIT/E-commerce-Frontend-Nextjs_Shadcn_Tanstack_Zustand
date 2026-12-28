"use client";

import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import type { FormEvent } from "react";

import { SubmitButton } from "@/components/submit-button";
import { TextField } from "@/components/text-field";
import { buttonVariants } from "@/components/ui/button";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { ROUTES } from "@/constants/routes";
import { resetPassword } from "@/features/auth/api/account-actions";
import { PASSWORD_MIN_LENGTH } from "@/features/auth/constants";
import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";

export function ResetPasswordForm({ token }: { token: string }) {
  const { mutate, data, isPending, isError } = useMutation({
    mutationFn: (password: string) => resetPassword(token, password),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    mutate(String(new FormData(event.currentTarget).get("password")));
  }

  if (data?.success) {
    return (
      <div className="space-y-6 text-center">
        <p role="status">Your password has been changed.</p>
        <Link href={ROUTES.LOGIN} className={buttonVariants({ size: "lg" })}>
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={handleSubmit}>
      <FieldGroup>
        <TextField
          name="password"
          label="New password"
          type="password"
          autoComplete="new-password"
          minLength={PASSWORD_MIN_LENGTH}
          description={`At least ${PASSWORD_MIN_LENGTH} characters.`}
          required
        />
        {isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
        {data?.success === false && (
          <FieldError>
            {data.message}{" "}
            <Link href={ROUTES.FORGOT_PASSWORD} className="underline">
              Request a new link
            </Link>
          </FieldError>
        )}
        <SubmitButton isPending={isPending}>Change password</SubmitButton>
      </FieldGroup>
    </form>
  );
}
