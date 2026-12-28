import type { ReactNode } from "react";

type AuthPageProps = {
  title: string;
  description?: ReactNode;
  children: ReactNode;
};

export function AuthPage({ title, description, children }: AuthPageProps) {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-16">
      <div className="mb-8 text-center">
        <h1 className="text-xl font-bold">{title}</h1>
        {description && (
          <div className="mt-1 text-sm text-muted-foreground">
            {description}
          </div>
        )}
      </div>
      {children}
    </main>
  );
}
