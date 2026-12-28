"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/constants/routes";
import { login } from "@/features/auth/api/login";
import { LOGIN_ERROR, LOGIN_ERROR_MESSAGES } from "@/features/auth/constants";
import type { LoginError } from "@/features/auth/types";

const INPUT_CLASS = "h-10 rounded-none px-3 read-only:bg-muted";

export function LoginForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordStep, setIsPasswordStep] = useState(false);

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (result) => {
      if (!result.success) return;
      queryClient.clear();
      router.replace(ROUTES.HOME);
    },
  });

  const isSignedIn = loginMutation.data?.success === true;
  const isBusy = loginMutation.isPending || isSignedIn;
  const error = getError();

  function getError(): LoginError | undefined {
    if (loginMutation.isError) return LOGIN_ERROR.UNKNOWN;
    if (loginMutation.data?.success === false) return loginMutation.data.error;
    return undefined;
  }

  function getSubmitLabel() {
    if (isBusy) return "Signing in...";
    return isPasswordStep ? "Sign in" : "Continue";
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isBusy) return;
    if (!isPasswordStep) {
      setIsPasswordStep(true);
      return;
    }
    loginMutation.mutate({ email, password });
  }

  function handleChangeEmail() {
    setIsPasswordStep(false);
    setPassword("");
    loginMutation.reset();
  }

  return (
    <form method="post" onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="email">Email address</FieldLabel>
            {isPasswordStep && (
              <Button
                type="button"
                variant="link"
                className="h-auto p-0"
                disabled={isBusy}
                onClick={handleChangeEmail}
              >
                Change
              </Button>
            )}
          </div>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            required
            readOnly={isPasswordStep}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={INPUT_CLASS}
          />
        </Field>

        {isPasswordStep && (
          <Field data-invalid={error !== undefined}>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              autoFocus
              aria-invalid={error !== undefined}
              aria-describedby={error ? "login-error" : undefined}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={INPUT_CLASS}
            />
            {error && (
              <FieldError id="login-error">
                {LOGIN_ERROR_MESSAGES[error]}
                {error === LOGIN_ERROR.EMAIL_NOT_VERIFIED && (
                  <>
                    {" "}
                    <Link href={ROUTES.VERIFY_EMAIL} className="underline">
                      Send a new link
                    </Link>
                  </>
                )}
              </FieldError>
            )}
          </Field>
        )}

        <Button
          type="submit"
          disabled={isBusy}
          className="h-11 w-full rounded-none font-bold uppercase"
        >
          {getSubmitLabel()}
        </Button>
      </FieldGroup>
    </form>
  );
}
