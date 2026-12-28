import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/constants/routes";
import { cartQuery } from "@/features/cart/api/cart-query";
import { GENERIC_ERROR_MESSAGE, type ActionResult } from "@/lib/action-result";

export function useCartMutation(action: () => Promise<ActionResult>) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate, data, isPending, isError } = useMutation({
    mutationFn: action,
    onSuccess: async (result) => {
      if (result.success) {
        await queryClient.invalidateQueries({ queryKey: cartQuery.queryKey });
      } else if (result.isSignedOut) {
        router.push(ROUTES.LOGIN);
      }
    },
  });

  const errorMessage = data?.success === false ? data.message : undefined;
  return {
    mutate: () => mutate(),
    isPending,
    isSuccess: data?.success === true,
    errorMessage: isError ? GENERIC_ERROR_MESSAGE : errorMessage,
  };
}
