import { labels } from "./site-header.copy";
import ThemeSwitch from "@/components/theme-switch/theme-switch";

type Props = { locale: "en" | "fa"; setLocale: (locale: "en" | "fa") => void };

export default function SiteHeaderControls({ locale, setLocale }: Props) {
  const t = labels[locale];
  return <>
    <div aria-label={locale === "fa" ? "انتخاب زبان" : "Language selection"} className="flex items-center gap-0.5 text-[12px]">
      <button type="button" onClick={() => setLocale("en")} aria-pressed={locale === "en"}
        className={`rounded-full px-1 py-2 transition-colors hover:text-[var(--text)] ${locale === "en" ? "text-[var(--text)]" : "text-[var(--text-secondary)]"}`}>
        EN<span className="sr-only"> — {t.english}</span>
      </button>
      <span aria-hidden="true" className="text-[var(--text-muted)]">/</span>
      <button type="button" onClick={() => setLocale("fa")} aria-pressed={locale === "fa"}
        className={`rounded-full px-1 py-2 transition-colors hover:text-[var(--text)] ${locale === "fa" ? "text-[var(--text)]" : "text-[var(--text-secondary)]"}`}>
        FA<span className="sr-only"> — {t.persian}</span>
      </button>
    </div>
    <span aria-hidden="true" className="h-4 w-px bg-[var(--border)]" />
    <ThemeSwitch />
  </>;
}
