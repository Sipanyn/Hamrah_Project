import { useEffect, useState } from "react";
import { usePreferences } from "@/preferences/use-preferences";
import BrandLogo from "@/components/brand/brand-logo";
import SiteHeaderControls from "./site-header-controls";
import SiteNavLinks from "./site-nav-links";
import { labels } from "./site-header.copy";
import styles from "./site-header.module.css";

export default function Navbar() {
  const { locale, direction, setLocale } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = labels[locale];

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header dir={direction} data-scrolled={isScrolled}
    className={`${styles.novaNavbar} fixed inset-x-3 top-3 z-50 mx-auto max-w-[1720px] rounded-full text-[var(--text)] sm:inset-x-6 lg:inset-x-10`}>
    <div className="relative mx-auto flex min-h-[64px] max-w-[1720px] items-center gap-2 px-5 sm:gap-4 sm:px-8 lg:gap-7 lg:px-10">
      <BrandLogo />
      <span aria-hidden="true" className="hidden h-px min-w-6 flex-1 bg-[var(--border)] md:block" />
      <nav aria-label={locale === "fa" ? "ناوبری اصلی" : "Main navigation"}
        className="hidden items-center gap-5 md:flex lg:gap-8"><SiteNavLinks locale={locale} /></nav>
      <span aria-hidden="true" className="hidden h-px min-w-6 flex-1 bg-[var(--border)] md:block" />
      <div className="ms-auto flex shrink-0 items-center gap-1 sm:gap-3 md:ms-0">
        <SiteHeaderControls locale={locale} setLocale={setLocale} />
        <button type="button" onClick={() => setMobileOpen((open) => !open)}
          aria-label={t.menu} aria-expanded={mobileOpen}
          className="grid size-8 place-items-center rounded-full border border-[var(--border)] text-[var(--text)] md:hidden">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-4">
            <path d={mobileOpen ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
    {mobileOpen && <nav aria-label={locale === "fa" ? "ناوبری اصلی" : "Main navigation"}
      className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-1 border-t border-[var(--border)] px-5 py-3 md:hidden">
      <SiteNavLinks locale={locale} mobile onNavigate={() => setMobileOpen(false)} />
    </nav>}
  </header>;
}
