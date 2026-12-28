"use client";

import { StatusPage } from "@/components/status-page";
import { Button } from "@/components/ui/button";

import "./globals.css";

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <title>Something went wrong</title>
        <StatusPage
          title="Something went wrong"
          message="The site could not load. Please try again."
        >
          <Button size="lg" onClick={() => retry()}>
            Try again
          </Button>
        </StatusPage>
      </body>
    </html>
  );
}
