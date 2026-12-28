"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";

import { SubmitButton } from "@/components/submit-button";
import { TextField } from "@/components/text-field";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { register, resendVerification } from "@/features/auth/api/account-actions";
import { userNameQuery } from "@/features/auth/api/user-name-query";
import { EmailRequestForm } from "@/features/auth/components/email-request-form";
import {
  PASSWORD_MIN_LENGTH,
  USER_NAME_MAX_LENGTH,
  USER_NAME_MIN_LENGTH,
} from "@/features/auth/constants";
import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";
import { HttpError } from "@/lib/http-error";

export function RegisterForm() {
  const [userName, setUserName] = useState("");
  const userNameCheck = useQuery(userNameQuery(userName));
  const { mutate, data, variables, isPending, isError } = useMutation({
    mutationFn: register,
  });

  function getUserNameError() {
    if (userNameCheck.data?.available === false) {
      return "This user name is already taken.";
    }
    const { error } = userNameCheck;
    return error instanceof HttpError ? error.message : undefined;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    mutate({
      email: String(formData.get("email")),
      userName: String(formData.get("userName")),
      password: String(formData.get("password")),
    });
  }

  if (data?.success) {
    return (
      <div className="space-y-6">
        <p role="status" className="text-center">
          We sent a verification link to <strong>{variables?.email}</strong>.
          Open it to activate your account.
        </p>
        <EmailRequestForm
          action={resendVerification}
          submitLabel="Resend link"
          defaultEmail={variables?.email}
        />
      </div>
    );
  }

  const userNameError = getUserNameError();

  return (
    <form method="post" onSubmit={handleSubmit}>
      <FieldGroup>
        <TextField
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          required
        />
        <div className="space-y-2">
          <TextField
            name="userName"
            label="User name"
            autoComplete="nickname"
            minLength={USER_NAME_MIN_LENGTH}
            maxLength={USER_NAME_MAX_LENGTH}
            required
            aria-invalid={userNameError !== undefined}
            onBlur={(event) => setUserName(event.target.value.trim())}
          />
          {/* Fixed height: the check runs on blur and must not move the button. */}
          <div className="min-h-5 text-sm">
            {userNameError && <FieldError>{userNameError}</FieldError>}
            {userNameCheck.data?.available && (
              <p className="text-success">This user name is available.</p>
            )}
          </div>
        </div>
        <TextField
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          minLength={PASSWORD_MIN_LENGTH}
          description={`At least ${PASSWORD_MIN_LENGTH} characters.`}
          required
        />
        {isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
        {data?.success === false && <FieldError>{data.message}</FieldError>}
        <SubmitButton isPending={isPending}>Create account</SubmitButton>
      </FieldGroup>
    </form>
  );
}
