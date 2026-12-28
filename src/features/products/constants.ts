// The keys and attribute names are the ones the backend expects.
export const PRODUCT_TYPES = {
  Clothing: {
    label: "Clothing",
    attributes: { brand: "Brand", size: "Size", material: "Material" },
  },
  Electronic: {
    label: "Electronics",
    attributes: { manufacturer: "Manufacturer", model: "Model", color: "Color" },
  },
} as const;

// Database column limits
export const TEXT_MAX_LENGTH = 255;
export const ATTRIBUTE_MAX_LENGTH = 50;
export const PRICE_MAX = 9_999_999_999;
export const QUANTITY_MAX = 2_147_483_647;
