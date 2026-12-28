import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthPage } from "@/features/auth/components/auth-page";
import { VerifyEmail } from "@/features/auth/components/verify-email";
import { TOKEN_QUERY_PARAM } from "@/features/auth/constants";
import { getSearchParam } from "@/lib/get-search-param";

export const metadata: Metadata = {
  title: "Verify your email",
};

export default function VerifyEmailPage({
  searchParams,
}: PageProps<"/verify-email">) {
  return (
    <AuthPage title="Verify your email">
      <Suspense>
        {searchParams.then((params) => (
          <VerifyEmail token={getSearchParam(params, TOKEN_QUERY_PARAM)} />
        ))}
      </Suspense>
    </AuthPage>
  );
}
