export type LocaleResult<T> = { status: number; bodyText: string; result?: T };

/** `token` is optional: publicly readable Hygraph models work without it,
 * so the API still serves data when no token is configured. */
export async function fetchLocale<T>(
  endpoint: string, token: string | null, locale: "en" | "fa_IR", query: string,
): Promise<LocaleResult<T>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "gcms-locales": locale,
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({ query }),
  });
  const bodyText = await response.text();
  try { return { status: response.status, bodyText, result: JSON.parse(bodyText) as T }; }
  catch { return { status: response.status, bodyText }; }
}
