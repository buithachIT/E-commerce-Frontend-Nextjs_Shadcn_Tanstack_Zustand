export function parsePage(value: string | undefined) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 ? page : 1;
}
