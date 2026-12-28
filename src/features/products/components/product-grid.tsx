import Link from "next/link";
import type { ReactNode } from "react";

import { ProductImage } from "@/components/product-image";
import { ROUTES } from "@/constants/routes";
import type { Product } from "@/features/products/types";
import { formatPrice } from "@/lib/format-price";

type ProductHref = ReturnType<
  typeof ROUTES.PRODUCT | typeof ROUTES.EDIT_PRODUCT
>;

type ProductGridProps<T extends Product> = {
  products: T[];
  renderAction: (product: T) => ReactNode;
  getHref?: (product: T) => ProductHref;
};

export function ProductGrid<T extends Product>({
  products,
  renderAction,
  getHref = ({ id }) => ROUTES.PRODUCT(id),
}: ProductGridProps<T>) {
  if (products.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        No products to show.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-5">
      {products.map((product) => (
        <li key={product.id} className="flex flex-col overflow-hidden rounded-md bg-card">
          <Link href={getHref(product)} aria-hidden tabIndex={-1}>
            <ProductImage src={product.product_thumb} alt="" />
          </Link>
          <div className="flex flex-1 flex-col gap-2 p-3">
            <h3 className="line-clamp-2 text-sm">
              <Link href={getHref(product)} className="hover:underline">
                {product.product_name}
              </Link>
            </h3>
            <p className="font-bold">
              {formatPrice(Number(product.product_price))}
            </p>
            <div className="mt-auto">{renderAction(product)}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
