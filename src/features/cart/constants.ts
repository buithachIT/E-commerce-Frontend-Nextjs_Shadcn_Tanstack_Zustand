export const SHIPPING_FIELDS = {
  name: { label: "Full name", autoComplete: "name", maxLength: 100 },
  phone: { label: "Phone number", autoComplete: "tel", maxLength: 20 },
  address: { label: "Address", autoComplete: "street-address", maxLength: 255 },
} as const;

export const CASH_ON_DELIVERY = "cod";
