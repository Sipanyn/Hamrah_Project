type DownloadCvPdfOptions = {
  filename: string;
};

/** Copies localStorage so the server-side browser renders the same locale/theme. */
function snapshotLocalStorage(): Record<string, string> {
  const entries: Record<string, string> = {};
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key === null) continue;
      const value = window.localStorage.getItem(key);
      if (value !== null) entries[key] = value;
    }
  } catch {
    // Storage blocked: the server falls back to the app defaults.
  }
  return entries;
}

/**
 * Asks the /api/cv function (headless Chrome) to render the current page and
 * downloads the resulting single-page PDF. The PDF is rendered by a real
 * browser, so it matches the screen exactly.
 */
export async function downloadCvPdf({
  filename,
}: DownloadCvPdfOptions): Promise<void> {
  await document.fonts.ready;

  const response = await fetch("/api/cv", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      path: `${window.location.pathname}${window.location.search}`,
      width: document.documentElement.clientWidth,
      localStorage: snapshotLocalStorage(),
      filename,
    }),
  });

  if (!response.ok) {
    throw new Error(`PDF request failed with status ${response.status}`);
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
