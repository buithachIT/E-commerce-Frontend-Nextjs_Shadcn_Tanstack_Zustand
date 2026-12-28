"use client";

import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { setProductPublished } from "@/features/products/api/product-actions";
import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";

type PublishButtonProps = {
  productId: string;
  isPublished: boolean;
};

export function PublishButton({ productId, isPublished }: PublishButtonProps) {
  const { mutate, data, isPending, isError } = useMutation({
    mutationFn: () => setProductPublished(productId, !isPublished),
  });

  return (
    <>
      <Button
        variant={isPublished ? "outline" : "default"}
        className="w-full rounded-none"
        disabled={isPending}
        onClick={() => mutate()}
      >
        {isPublished ? "Unpublish" : "Publish"}
      </Button>
      {isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
      {data?.success === false && <FieldError>{data.message}</FieldError>}
    </>
  );
}
