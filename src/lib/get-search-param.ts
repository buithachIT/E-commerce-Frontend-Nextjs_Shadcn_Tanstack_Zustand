type SearchParams = Record<string, string | string[] | undefined>;

export function getSearchParam(params: SearchParams, name: string) {
  const value = params[name];
  return Array.isArray(value) ? value[0] : value;
}
