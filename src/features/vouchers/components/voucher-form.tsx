"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { SubmitButton } from "@/components/submit-button";
import { TextField } from "@/components/text-field";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { ROUTES } from "@/constants/routes";
import { createVoucher } from "@/features/vouchers/api/create-voucher";
import {
  AMOUNT_MAX,
  CODE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  PERCENTAGE_MAX,
  USES_MAX,
  VOUCHER_TYPES,
} from "@/features/vouchers/constants";
import type { VoucherType } from "@/features/vouchers/types";
import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";

export function VoucherForm() {
  const router = useRouter();
  const [type, setType] = useState<VoucherType>("percentage");
  const isPercentage = type === "percentage";

  const { mutate, data, isPending, isError } = useMutation({
    mutationFn: createVoucher,
    onSuccess: (result) => {
      if (result.success) router.push(ROUTES.MY_VOUCHERS);
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const getText = (name: string) => String(formData.get(name) ?? "");
    const getNumber = (name: string) => Number(getText(name));
    // The input has no time zone, so convert it here, in the seller's zone.
    const getDate = (name: string) => new Date(getText(name)).toISOString();
    mutate({
      name: getText("name"),
      code: getText("code"),
      type,
      value: getNumber("value"),
      maxValue: getNumber("maxValue"),
      minOrderValue: getNumber("minOrderValue"),
      maxUses: getNumber("maxUses"),
      maxUsesPerUser: getNumber("maxUsesPerUser"),
      startDate: getDate("startDate"),
      endDate: getDate("endDate"),
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit}>
      <FieldGroup>
        <TextField name="name" label="Name" maxLength={NAME_MAX_LENGTH} required />
        <TextField
          name="code"
          label="Code"
          maxLength={CODE_MAX_LENGTH}
          description="Buyers must type it exactly, including upper and lower case."
          required
        />
        <Field>
          <FieldLabel htmlFor="type">Type</FieldLabel>
          <NativeSelect
            id="type"
            className="w-full"
            value={type}
            onChange={(event) => setType(event.target.value as VoucherType)}
          >
            {Object.entries(VOUCHER_TYPES).map(([value, label]) => (
              <NativeSelectOption key={value} value={value}>
                {label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <TextField
          name="value"
          label={isPercentage ? "Discount (%)" : "Discount"}
          type="number"
          min={1}
          max={isPercentage ? PERCENTAGE_MAX : AMOUNT_MAX}
          required
        />
        {isPercentage && (
          <TextField
            name="maxValue"
            label="Maximum discount"
            type="number"
            min={0}
            max={AMOUNT_MAX}
            defaultValue={0}
            description="0 means no limit."
            required
          />
        )}
        <TextField
          name="minOrderValue"
          label="Minimum order"
          type="number"
          min={0}
          max={AMOUNT_MAX}
          defaultValue={0}
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <TextField
            name="maxUses"
            label="Total uses"
            type="number"
            min={0}
            max={USES_MAX}
            defaultValue={0}
            description="0 means no limit."
            required
          />
          <TextField
            name="maxUsesPerUser"
            label="Uses per buyer"
            type="number"
            min={0}
            max={USES_MAX}
            defaultValue={1}
            description="0 means no limit."
            required
          />
        </div>
        <TextField name="startDate" label="Starts" type="datetime-local" required />
        <TextField name="endDate" label="Ends" type="datetime-local" required />
        {isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
        {data?.success === false && <FieldError>{data.message}</FieldError>}
        <SubmitButton isPending={isPending}>Create voucher</SubmitButton>
      </FieldGroup>
    </form>
  );
}
