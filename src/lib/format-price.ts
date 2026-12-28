import { siteConfig } from "@/config/site";

const formatter = new Intl.NumberFormat("en", {
  style: "currency",
  currency: siteConfig.currency,
});

export function formatPrice(price: number) {
  return formatter.format(price);
}
