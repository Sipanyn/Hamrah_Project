import { useState } from "react";
import type { Locale } from "@/data/blog-types";
import type { Theme } from "@/preferences/preferences-context";

export function useCvDownload(slug: string, locale: Locale, theme: Theme, errorMessage: string) {
  const [downloading, setDownloading] = useState(false);
  const handleDownload = async () => {
    setDownloading(true);
    try {
      const response = await fetch(`/api/member-pdf?slug=${encodeURIComponent(slug)}&locale=${locale}&theme=${theme}`);
      if (!response.ok) throw new Error("PDF generation failed");
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url; link.download = `${slug}-cv.pdf`;
      document.body.append(link); link.click(); link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { window.alert(errorMessage); }
    finally { setDownloading(false); }
  };
  return { downloading, handleDownload };
}
