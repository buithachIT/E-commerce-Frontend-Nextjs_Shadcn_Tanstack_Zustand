"use client";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { addToCart } from "@/features/cart/api/cart-actions";
import { useCartMutation } from "@/features/cart/hooks/use-cart-mutation";

export function AddToCartButton({ productId }: { productId: string }) {
  const { mutate, isPending, isSuccess, errorMessage } = useCartMutation(() =>
    addToCart(productId),
  );

  return (
    <>
      <Button
        className="w-full rounded-none"
        disabled={isPending}
        onClick={mutate}
      >
        {isSuccess ? "Added. Add more" : "Add to cart"}
      </Button>
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </>
  );
}
