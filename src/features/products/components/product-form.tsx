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
import { Textarea } from "@/components/ui/textarea";
import { ROUTES } from "@/constants/routes";
import { createProduct, updateProduct } from "@/features/products/api/product-actions";
import {
  ATTRIBUTE_MAX_LENGTH,
  PRICE_MAX,
  PRODUCT_TYPES,
  QUANTITY_MAX,
  TEXT_MAX_LENGTH,
} from "@/features/products/constants";
import type {
  CategoryOption,
  NewProduct,
  ProductDetail,
  ProductType,
} from "@/features/products/types";
import { GENERIC_ERROR_MESSAGE } from "@/lib/action-result";

type ProductFormProps = {
  categories: CategoryOption[];
  product?: ProductDetail;
};

export function ProductForm({ categories, product }: ProductFormProps) {
  const router = useRouter();
  const [type, setType] = useState<ProductType>(
    product?.product_type ?? "Clothing",
  );
  const attributes = Object.entries(PRODUCT_TYPES[type].attributes);

  const { mutate, data, isPending, isError } = useMutation({
    mutationFn: (values: NewProduct) =>
      product ? updateProduct(product.id, values) : createProduct(values),
    onSuccess: (result) => {
      if (result.success) router.push(ROUTES.MY_PRODUCTS);
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const getText = (name: string) => String(formData.get(name));
    mutate({
      name: getText("name"),
      thumb: getText("thumb"),
      description: getText("description"),
      price: Number(getText("price")),
      quantity: Number(getText("quantity")),
      type,
      categoryId: Number(getText("category")) || null,
      attributes: Object.fromEntries(
        attributes.map(([name]) => [name, getText(name)]),
      ),
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit}>
      <FieldGroup>
        <TextField
          name="name"
          label="Name"
          maxLength={TEXT_MAX_LENGTH}
          defaultValue={product?.product_name}
          required
        />
        <TextField
          name="thumb"
          label="Image URL"
          type="url"
          defaultValue={product?.product_thumb}
          maxLength={TEXT_MAX_LENGTH}
          required
        />
        <Field>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <Textarea
            id="description"
            name="description"
            defaultValue={product?.product_description ?? ""}
            className="rounded-none"
          />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <TextField
            name="price"
            label="Price"
            type="number"
            min={1}
            max={PRICE_MAX}
            defaultValue={product && Number(product.product_price)}
            required
          />
          <TextField
            name="quantity"
            label="Quantity"
            type="number"
            min={0}
            max={QUANTITY_MAX}
            defaultValue={product?.product_quantity}
            required
          />
        </div>
        <Field>
          <FieldLabel htmlFor="category">Category</FieldLabel>
          <NativeSelect
            id="category"
            name="category"
            className="w-full"
            defaultValue={product?.product_category_id ?? ""}
          >
            <NativeSelectOption value="">No category</NativeSelectOption>
            {categories.map(({ id, category_name }) => (
              <NativeSelectOption key={id} value={id}>
                {category_name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="type">Type</FieldLabel>
          <NativeSelect
            id="type"
            className="w-full"
            value={type}
            disabled={product !== undefined}
            onChange={(event) => setType(event.target.value as ProductType)}
          >
            {Object.entries(PRODUCT_TYPES).map(([value, { label }]) => (
              <NativeSelectOption key={value} value={value}>
                {label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        {attributes.map(([name, label]) => (
          <TextField
            key={name}
            name={name}
            label={label}
            maxLength={ATTRIBUTE_MAX_LENGTH}
            defaultValue={product?.product_attributes?.[name]}
            required
          />
        ))}
        {isError && <FieldError>{GENERIC_ERROR_MESSAGE}</FieldError>}
        {data?.success === false && <FieldError>{data.message}</FieldError>}
        <SubmitButton isPending={isPending}>
          {product ? "Save changes" : "Save as draft"}
        </SubmitButton>
      </FieldGroup>
    </form>
  );
}
