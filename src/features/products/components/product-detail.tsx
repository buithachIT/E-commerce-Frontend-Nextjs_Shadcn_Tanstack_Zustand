import type { ReactNode } from "react";

import { ProductImage } from "@/components/product-image";
import { PRODUCT_TYPES } from "@/features/products/constants";
import type { ProductDetail } from "@/features/products/types";
import { formatPrice } from "@/lib/format-price";

type ProductDetailViewProps = {
  product: ProductDetail;
  action: ReactNode;
};

export function ProductDetailView({ product, action }: ProductDetailViewProps) {
  const { attributes } = PRODUCT_TYPES[product.product_type];

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <ProductImage src={product.product_thumb} alt={product.product_name} />
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">{product.product_name}</h1>
        <p className="text-sm text-muted-foreground">
          Sold by {product.shop_name}
        </p>
        <p className="text-2xl font-extrabold">
          {formatPrice(Number(product.product_price))}
        </p>
        <p className="text-sm">
          {product.product_quantity > 0
            ? `${product.product_quantity} in stock`
            : "Out of stock"}
        </p>
        {product.product_quantity > 0 && <div>{action}</div>}
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-t pt-4 text-sm">
          {Object.entries(attributes).map(([name, label]) => (
            <div key={name} className="contents">
              <dt className="text-muted-foreground">{label}</dt>
              <dd>{product.product_attributes?.[name]}</dd>
            </div>
          ))}
        </dl>
        {product.product_description && (
          <p className="whitespace-pre-line">{product.product_description}</p>
        )}
      </div>
    </div>
  );
}
