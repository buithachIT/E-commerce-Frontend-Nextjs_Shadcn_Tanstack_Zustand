import "server-only";

import { connection } from "next/server";
import { cache } from "react";

import type { Category } from "@/features/categories/types";
import { backend } from "@/lib/backend";

export const getCategories = cache(async () => {
  // Without this, the build would need a running backend.
  await connection();
  return backend<Category[]>("/category");
});
