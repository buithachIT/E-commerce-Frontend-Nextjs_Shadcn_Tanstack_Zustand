import { TrendingUp } from "lucide-react";
import Link from "next/link";

import { ProductImage } from "@/components/product-image";
import { ROUTES } from "@/constants/routes";
import type { Product } from "@/features/products/types";
import { formatPrice } from "@/lib/format-price";

export function NewArrivalsBanner({ products }: { products: Product[] }) {
  return (
    <section
      aria-labelledby="new-arrivals"
      className="grid overflow-hidden rounded-lg bg-promo-muted md:grid-cols-[1fr_3fr]"
    >
      <div className="flex flex-col justify-center gap-2 bg-promo p-6 text-promo-foreground md:rounded-r-[3rem]">
        <p className="flex items-center gap-2 text-lg font-bold italic">
          <TrendingUp className="size-5" aria-hidden />
          Trends
        </p>
        <h2 id="new-arrivals" className="text-3xl font-extrabold">
          New arrivals
        </h2>
      </div>
      <ul className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-4 md:gap-6 md:p-8">
        {products.map((product) => (
          <li
            key={product.id}
            className="relative rounded-sm bg-background/60 p-1.5"
          >
            <Link href={ROUTES.PRODUCT(product.id)}>
              <ProductImage
                src={product.product_thumb}
                alt={product.product_name}
                className="aspect-3/4"
              />
            </Link>
            <p className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto w-fit rounded-full bg-background/85 px-3 py-0.5 font-extrabold">
              {formatPrice(Number(product.product_price))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
