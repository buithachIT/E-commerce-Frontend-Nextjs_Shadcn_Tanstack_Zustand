import { siteConfig } from "@/config/site";

const formatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: siteConfig.timeZone,
});

export function formatDate(date: string) {
  return formatter.format(new Date(date));
}
