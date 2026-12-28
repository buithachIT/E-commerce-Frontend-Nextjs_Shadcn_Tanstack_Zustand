import type { PRODUCT_TYPES } from "@/features/products/constants";

export type Product = {
  id: string;
  product_name: string;
  product_price: string;
  product_thumb: string;
};

export type OwnProduct = Product & {
  product_quantity: number;
  is_published: boolean;
};

export type ProductType = keyof typeof PRODUCT_TYPES;

export type NewProduct = {
  name: string;
  thumb: string;
  description: string;
  price: number;
  quantity: number;
  type: ProductType;
  attributes: Record<string, string>;
};
