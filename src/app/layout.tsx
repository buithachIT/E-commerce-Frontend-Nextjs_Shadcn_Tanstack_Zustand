import type { Metadata } from "next";
import { Geist_Mono, Mulish } from "next/font/google";
import { Suspense } from "react";

import { RouteProgress } from "@/components/route-progress";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/config/site";
import { AccountNav, SignInLink } from "@/features/auth/components/account-nav";
import { CartLink } from "@/features/cart/components/cart-link";
import { CartNav } from "@/features/cart/components/cart-nav";
import { CategoryNav } from "@/features/categories/components/category-nav";
import { QueryProvider } from "@/providers/query-provider";

import "./globals.css";

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin", "vietnamese"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${mulish.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense>
          <RouteProgress />
        </Suspense>
        <QueryProvider>
          <SiteHeader
            account={
              <Suspense fallback={<SignInLink />}>
                <AccountNav />
              </Suspense>
            }
            cart={
              <Suspense fallback={<CartLink isSignedIn={false} />}>
                <CartNav />
              </Suspense>
            }
            categories={
              <Suspense>
                <CategoryNav />
              </Suspense>
            }
          />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
