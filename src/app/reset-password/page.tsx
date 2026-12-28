import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthPage } from "@/features/auth/components/auth-page";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";
import { TOKEN_QUERY_PARAM } from "@/features/auth/constants";
import { getSearchParam } from "@/lib/get-search-param";

export const metadata: Metadata = {
  title: "Reset password",
};

export default function ResetPasswordPage({
  searchParams,
}: PageProps<"/reset-password">) {
  return (
    <AuthPage title="Reset password">
      <Suspense>
        {searchParams.then((params) => (
          <ResetPasswordForm
            token={getSearchParam(params, TOKEN_QUERY_PARAM) ?? ""}
          />
        ))}
      </Suspense>
    </AuthPage>
  );
}
