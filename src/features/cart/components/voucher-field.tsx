"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type VoucherFieldProps = {
  appliedCode?: string;
  errorMessage?: string;
  disabled: boolean;
  onApply: (code: string) => void;
};

export function VoucherField({
  appliedCode,
  errorMessage,
  disabled,
  onApply,
}: VoucherFieldProps) {
  const id = useId();
  const [code, setCode] = useState("");

  if (appliedCode) {
    return (
      <div className="flex items-center justify-between text-sm">
        <p className="text-success">Voucher {appliedCode} applied</p>
        <Button
          variant="link"
          type="button"
          disabled={disabled}
          onClick={() => onApply("")}
        >
          Remove
        </Button>
      </div>
    );
  }

  return (
    <Field>
      <FieldLabel htmlFor={id}>Shop voucher</FieldLabel>
      <div className="flex gap-2">
        <Input
          id={id}
          value={code}
          onChange={(event) => setCode(event.target.value)}
          className="h-10 rounded-none px-3"
        />
        <Button
          type="button"
          variant="outline"
          className="h-10 rounded-none"
          disabled={disabled || !code.trim()}
          onClick={() => onApply(code.trim())}
        >
          Apply
        </Button>
      </div>
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </Field>
  );
}
