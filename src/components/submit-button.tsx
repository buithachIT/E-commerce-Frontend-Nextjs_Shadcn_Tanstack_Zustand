import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

type SubmitButtonProps = {
  isPending: boolean;
  children: ReactNode;
};

export function SubmitButton({ isPending, children }: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={isPending}
      className="h-11 w-full rounded-none font-bold uppercase"
    >
      {isPending ? "Please wait..." : children}
    </Button>
  );
}
