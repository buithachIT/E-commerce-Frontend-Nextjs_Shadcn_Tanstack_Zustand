"use client";

import { useMutation } from "@tanstack/react-query";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { GENERIC_ERROR_MESSAGE, type ActionResult } from "@/lib/action-result";

type CancelOrderButtonProps = {
  action: () => Promise<ActionResult>;
};

export function CancelOrderButton({ action }: CancelOrderButtonProps) {
  const { mutate, reset, data, isPending, isError } = useMutation({
    mutationFn: () => action(),
  });

  return (
    <AlertDialog onOpenChange={() => reset()}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Cancel order
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel this order?</AlertDialogTitle>
          <AlertDialogDescription>
            This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
        {data?.success === false && <FieldError>{data.message}</FieldError>}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Keep order</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={isPending}
            onClick={() => mutate()}
          >
            Yes, cancel
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
