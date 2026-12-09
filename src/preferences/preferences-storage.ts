import type { Locale } from "@/data/blog-types";
import type { Theme } from "./preferences-context";

const STORAGE_KEY = "nova-preferences";
type Preferences = { locale: Locale; theme: Theme };

export function getInitialPreferences(): Preferences {
  if (typeof window === "undefined") return { locale: "en", theme: "light" };
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<Preferences>;
      return { locale: parsed.locale === "fa" ? "fa" : "en", theme: parsed.theme === "dark" ? "dark" : "light" };
    }
  } catch { /* Storage may be disabled; use defaults. */ }
  return { locale: "en", theme: "light" };
}

export function persistPreferences(preferences: Preferences): void {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences)); }
  catch { /* Storage may be disabled. */ }
}
