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

export type ProductDetail = OwnProduct & {
  product_description: string | null;
  product_type: ProductType;
  product_category_id: number | null;
  category_name: string | null;
  category_slug: string | null;
  shop_name: string;
  product_attributes: Record<string, string> | null;
};

export type ProductType = keyof typeof PRODUCT_TYPES;

export type CategoryOption = {
  id: number;
  category_name: string;
};

export type NewProduct = {
  name: string;
  thumb: string;
  description: string;
  price: number;
  quantity: number;
  type: ProductType;
  categoryId: number | null;
  attributes: Record<string, string>;
};
