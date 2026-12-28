"use client";

import { Plus, Trash2 } from "lucide-react";

import { ProductImage } from "@/components/product-image";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { addToCart, removeCartItem } from "@/features/cart/api/cart-actions";
import { useCartMutation } from "@/features/cart/hooks/use-cart-mutation";
import type { CartItem } from "@/features/cart/types";
import { formatPrice } from "@/lib/format-price";

export function CartItemRow({ item }: { item: CartItem }) {
  const { product_id, product_name, product_price, product_thumb, quantity } =
    item;
  const add = useCartMutation(() => addToCart(product_id));
  const remove = useCartMutation(() => removeCartItem(product_id));
  const isPending = add.isPending || remove.isPending;
  const errorMessage = add.errorMessage ?? remove.errorMessage;

  return (
    <li className="flex gap-4 py-4">
      <div className="w-20 shrink-0">
        <ProductImage src={product_thumb} alt="" />
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <h2 className="line-clamp-2 text-sm">{product_name}</h2>
        <p className="font-bold">{formatPrice(Number(product_price))}</p>
        <div className="flex items-center gap-2 text-sm">
          Quantity: {quantity}
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={`Add one more ${product_name}`}
            disabled={isPending}
            onClick={add.mutate}
          >
            <Plus />
          </Button>
        </div>
        {errorMessage && <FieldError>{errorMessage}</FieldError>}
      </div>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Remove ${product_name}`}
        disabled={isPending}
        onClick={remove.mutate}
      >
        <Trash2 />
      </Button>
    </li>
  );
}
