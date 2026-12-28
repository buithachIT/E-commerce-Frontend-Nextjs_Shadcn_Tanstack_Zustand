"use client";

import { useMutation } from "@tanstack/react-query";
import type { FormEvent } from "react";

import { SubmitButton } from "@/components/submit-button";
import { TextField } from "@/components/text-field";
import { FieldError, FieldGroup } from "@/components/ui/field";
import {
  GENERIC_ERROR_MESSAGE,
  type ActionResult,
} from "@/lib/action-result";

type EmailRequestFormProps = {
  action: (email: string) => Promise<ActionResult>;
  submitLabel: string;
  defaultEmail?: string;
};

export function EmailRequestForm({
  action,
  submitLabel,
  defaultEmail,
}: EmailRequestFormProps) {
  const { mutate, data, isPending, isError } = useMutation({
    mutationFn: action,
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    mutate(String(new FormData(event.currentTarget).get("email")));
  }

  return (
    <form method="post" onSubmit={handleSubmit}>
      <FieldGroup>
        <TextField
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          defaultValue={defaultEmail}
          required
        />
        {isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
        {data?.success === false && <FieldError>{data.message}</FieldError>}
        {data?.success && (
          <p role="status" className="text-sm text-success">
            If this email needs it, we have sent you a link. Check your inbox.
          </p>
        )}
        <SubmitButton isPending={isPending}>{submitLabel}</SubmitButton>
      </FieldGroup>
    </form>
  );
}
