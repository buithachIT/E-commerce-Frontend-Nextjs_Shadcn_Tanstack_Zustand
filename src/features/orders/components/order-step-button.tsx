"use client";

import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { updateShopOrderStatus } from "@/features/orders/api/order-actions";
import type { OrderStatus } from "@/features/orders/types";
import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";

type OrderStepButtonProps = {
  orderId: string;
  status: OrderStatus;
  label: string;
};

export function OrderStepButton({
  orderId,
  status,
  label,
}: OrderStepButtonProps) {
  const { mutate, data, isPending, isError } = useMutation({
    mutationFn: () => updateShopOrderStatus(orderId, status),
  });

  return (
    <div className="space-y-2">
      <Button disabled={isPending} onClick={() => mutate()}>
        {label}
      </Button>
      {isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
      {data?.success === false && <FieldError>{data.message}</FieldError>}
    </div>
  );
}
