
export type LocaleResult<T> = {
  status: number;
  bodyText: string;
  result?: T;
};


export async function fetchLocale<T>(
  endpoint: string,
  token: string | null,
  locale: "en" | "fa_IR",
  query: string,
): Promise<LocaleResult<T>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "gcms-locales": locale,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const body = JSON.stringify({ query });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      body,
      signal: controller.signal,
    });

    const bodyText = await response.text();

    try {
      return {
        status: response.status,
        bodyText,
        result: JSON.parse(bodyText) as T,
      };
    } catch {
      return {
        status: response.status,
        bodyText,
      };
    }
  } catch {
    return {
      status: 0,
      bodyText: "",
    };
  } finally {
    clearTimeout(timer);
  }
}
