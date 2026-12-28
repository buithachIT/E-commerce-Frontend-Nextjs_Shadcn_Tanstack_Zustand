import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search",
};

export default function SearchPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-16 text-center">
      <h1 className="text-xl font-bold">Search</h1>
      <p className="mt-2 text-muted-foreground">
        Search results are coming soon.
      </p>
    </main>
  );
}
