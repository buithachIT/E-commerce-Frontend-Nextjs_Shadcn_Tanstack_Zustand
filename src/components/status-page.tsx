import type { ReactNode } from "react";

type StatusPageProps = {
  title: string;
  message: string;
  children: ReactNode;
};

export function StatusPage({ title, message, children }: StatusPageProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-xl font-bold">{title}</h1>
      <p className="mt-2 mb-6 text-muted-foreground">{message}</p>
      <div className="flex gap-3">{children}</div>
    </main>
  );
}
