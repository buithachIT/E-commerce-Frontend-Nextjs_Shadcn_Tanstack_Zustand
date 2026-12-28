import { unstable_rethrow } from "next/navigation";

import { NavLink } from "@/components/nav-link";
import { ROUTES } from "@/constants/routes";
import { getCategories } from "@/features/categories/api/get-categories";
import type { Category } from "@/features/categories/types";

export async function CategoryNav() {
  const categories = await getNavCategories();
  return categories.map(({ id, category_name, category_slug }) => (
    <NavLink key={id} href={ROUTES.CATEGORY(category_slug)}>
      {category_name}
    </NavLink>
  ));
}

async function getNavCategories(): Promise<Category[]> {
  try {
    return await getCategories();
  } catch (error) {
    unstable_rethrow(error);
    // The header is on every page, so it must not take the page down.
    console.error("Loading the categories failed:", error);
    return [];
  }
}
