import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import BrandLogo from "../brand/brand-logo";
import ThemeSwitch from "../theme-switch/theme-switch";
import { usePreferences } from "../../preferences/preferences-context";
import styles from "./site-header.module.css";

const labels = {
  en: {
    home: "Home",
    team: "Team",
    projects: "Projects",
    journal: "Journal",
    contact: "Contact",
    light: "Switch to light mode",
    dark: "Switch to dark mode",
    menu: "Toggle navigation",
    english: "Switch to English",
    persian: "Switch to Persian",
  },
  fa: {
    home: "خانه",
    team: "تیم",
    projects: "پروژه‌ها",
    journal: "یادداشت‌ها",
    contact: "تماس",
    light: "رفتن به حالت روشن",
    dark: "رفتن به حالت تاریک",
    menu: "نمایش منو",
    english: "تغییر زبان به انگلیسی",
    persian: "تغییر زبان به فارسی",
  },
};

export default function Navbar() {
  const { locale, direction, setLocale } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = labels[locale];

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 12);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);
  const links = [
    { to: "/", label: t.home, end: true },
    { to: "/team", label: t.team },
    { to: "/projects", label: t.projects },
    { to: "/blog", label: t.journal },
  ];

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative whitespace-nowrap py-2 text-[12px] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:bg-nova-orange after:transition-transform ${isActive ? "text-[var(--text)] after:scale-x-100" : "text-[var(--text-secondary)] after:scale-x-0 hover:text-[var(--text)] hover:after:scale-x-100"}`;

  const navItems = (mobile = false) => (
    <>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end ?? false}
          className={navLinkClass}
          onClick={() => {
            if (mobile) setMobileOpen(false);
          }}
        >
          {link.label}
        </NavLink>
      ))}
      <Link
        to="/#contact"
        onClick={() => mobile && setMobileOpen(false)}
        className="whitespace-nowrap py-2 text-[12px] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text)]"
      >
        {t.contact}
      </Link>
    </>
  );

  return (
    <header
      dir={direction}
      data-scrolled={isScrolled}
      className={`${styles.novaNavbar} fixed inset-x-3 top-3 z-50 mx-auto max-w-[1720px] rounded-full text-[var(--text)] sm:inset-x-6 lg:inset-x-10`}
    >
      <div className="relative mx-auto flex min-h-[64px] max-w-[1720px] items-center gap-2 px-5 sm:gap-4 sm:px-8 lg:gap-7 lg:px-10">
        <BrandLogo />
        <span
          aria-hidden="true"
          className="hidden h-px min-w-6 flex-1 bg-[var(--border)] md:block"
        />
        <nav
          aria-label={locale === "fa" ? "ناوبری اصلی" : "Main navigation"}
          className="hidden items-center gap-5 md:flex lg:gap-8"
        >
          {navItems()}
        </nav>
        <span
          aria-hidden="true"
          className="hidden h-px min-w-6 flex-1 bg-[var(--border)] md:block"
        />

        <div className="ms-auto flex shrink-0 items-center gap-1 sm:gap-3 md:ms-0">
          <div
            aria-label={locale === "fa" ? "انتخاب زبان" : "Language selection"}
            className="flex items-center gap-0.5 text-[12px]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-label={t.english}
              aria-pressed={locale === "en"}
              className={`rounded-full px-1 py-2 transition-colors hover:text-[var(--text)] ${locale === "en" ? "text-[var(--text)]" : "text-[var(--text-secondary)]"}`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              /
            </span>
            <button
              type="button"
              onClick={() => setLocale("fa")}
              aria-label={t.persian}
              aria-pressed={locale === "fa"}
              className={`rounded-full px-1 py-2 transition-colors hover:text-[var(--text)] ${locale === "fa" ? "text-[var(--text)]" : "text-[var(--text-secondary)]"}`}
            >
              FA
            </button>
          </div>
          <span aria-hidden="true" className="h-4 w-px bg-[var(--border)]" />
          <ThemeSwitch />
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={t.menu}
            aria-expanded={mobileOpen}
            className="grid size-8 place-items-center rounded-full border border-[var(--border)] text-[var(--text)] md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="size-4"
            >
              <path
                d={
                  mobileOpen
                    ? "M6 6l12 12M18 6 6 18"
                    : "M4 7h16M4 12h16M4 17h16"
                }
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav
          aria-label={locale === "fa" ? "ناوبری اصلی" : "Main navigation"}
          className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-1 border-t border-[var(--border)] px-5 py-3 md:hidden"
        >
          {navItems(true)}
        </nav>
      )}
    </header>
  );
}
