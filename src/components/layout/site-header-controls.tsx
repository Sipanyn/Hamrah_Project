
import { labels } from "./site-header.copy";
import ThemeSwitch from "@/components/theme-switch/theme-switch";
import { useCommandPalette } from "@/components/command-palette/command-palette-context";

type Props = {
  locale: "en" | "fa";
  setLocale: (locale: "en" | "fa") => void;
};

export default function SiteHeaderControls({ locale, setLocale }: Props) {
  const t = labels[locale];
  const palette = useCommandPalette();

  return (
    <>
      <button
        type="button"
        onClick={() => palette.setOpen(true)}
        aria-label={t.palette}
        aria-haspopup="dialog"
        title={t.palette}
        className="grid size-8 place-items-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
          className="size-[18px]"
        >
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.4 15.4 4.2 4.2" />
        </svg>
      </button>

      <span aria-hidden="true" className="h-4 w-px bg-[var(--border)]" />

      <div
        aria-label={locale === "fa" ? "انتخاب زبان" : "Language selection"}
        className="flex items-center gap-0.5 text-[12px]"
      >
        <button
          type="button"
          onClick={() => setLocale("en")}
          aria-pressed={locale === "en"}
          className={`rounded-full px-1 py-2 transition-colors hover:text-[var(--text)] ${locale === "en" ? "text-[var(--text)]" : "text-[var(--text-secondary)]"}`}
        >
          EN<span className="sr-only"> — {t.english}</span>
        </button>

        <span aria-hidden="true" className="text-[var(--text-muted)]">/</span>

        <button
          type="button"
          onClick={() => setLocale("fa")}
          aria-pressed={locale === "fa"}
          className={`rounded-full px-1 py-2 transition-colors hover:text-[var(--text)] ${locale === "fa" ? "text-[var(--text)]" : "text-[var(--text-secondary)]"}`}
        >
          FA<span className="sr-only"> — {t.persian}</span>
        </button>
      </div>

      <span aria-hidden="true" className="h-4 w-px bg-[var(--border)]" />
      <ThemeSwitch />
    </>
  );
}
