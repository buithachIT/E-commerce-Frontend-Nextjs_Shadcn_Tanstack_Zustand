export function isHttpUrl(value: string) {
  return /^https?:\/\//i.test(value) && URL.canParse(value);
}
