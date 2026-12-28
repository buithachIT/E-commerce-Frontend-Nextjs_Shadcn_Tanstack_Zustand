import Link from "next/link";

import { ProductImage } from "@/components/product-image";
import { ROUTES } from "@/constants/routes";
import type { Category } from "@/features/categories/types";

export function CategoryList({ categories }: { categories: Category[] }) {
  return (
    <ul className="grid grid-cols-4 gap-x-3 gap-y-6 md:grid-cols-8 md:gap-x-6">
      {categories.map((category) => (
        <li key={category.id}>
          <Link
            href={ROUTES.CATEGORY(category.category_slug)}
            className="group flex flex-col items-center gap-3 text-center text-sm"
          >
            <ProductImage
              src={category.category_thumb}
              alt=""
              className="w-full max-w-28 rounded-[40%] bg-border"
            />
            <span className="line-clamp-2 group-hover:underline">
              {category.category_name}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
