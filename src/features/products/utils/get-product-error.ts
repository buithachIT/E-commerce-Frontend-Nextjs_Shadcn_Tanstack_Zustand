import {
  PRICE_MAX,
  PRODUCT_TYPES,
  QUANTITY_MAX,
} from "@/features/products/constants";
import type { NewProduct } from "@/features/products/types";
import { isHttpUrl } from "@/lib/is-http-url";

// The backend does not validate these fields.
export function getProductError(product: NewProduct): string | undefined {
  if (!product.name.trim()) return "Name is required.";
  if (!isHttpUrl(product.thumb)) {
    return "Image URL must start with http:// or https://.";
  }
  if (!(product.price > 0 && product.price <= PRICE_MAX)) {
    return "Price is not valid.";
  }
  if (
    !Number.isInteger(product.quantity) ||
    product.quantity < 0 ||
    product.quantity > QUANTITY_MAX
  ) {
    return "Quantity is not valid.";
  }
  if (!Object.hasOwn(PRODUCT_TYPES, product.type)) {
    return "Product type is not valid.";
  }
  const { attributes } = PRODUCT_TYPES[product.type];
  for (const [name, label] of Object.entries(attributes)) {
    if (!product.attributes[name]?.trim()) return `${label} is required.`;
  }
  return undefined;
}
