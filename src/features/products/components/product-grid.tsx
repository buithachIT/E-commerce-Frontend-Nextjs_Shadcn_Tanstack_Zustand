import type { ReactNode } from "react";

import { ProductImage } from "@/components/product-image";
import type { Product } from "@/features/products/types";
import { formatPrice } from "@/lib/format-price";

type ProductGridProps<T extends Product> = {
  products: T[];
  renderAction: (product: T) => ReactNode;
};

export function ProductGrid<T extends Product>({
  products,
  renderAction,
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
          <ProductImage src={product.product_thumb} alt="" />
          <div className="flex flex-1 flex-col gap-2 p-3">
            <h3 className="line-clamp-2 text-sm">{product.product_name}</h3>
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
