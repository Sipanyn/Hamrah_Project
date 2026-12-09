import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Locale } from "@/data/blog-types";
import { PreferencesContext } from "./preferences-context";
import { getInitialPreferences, persistPreferences } from "./preferences-storage";

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(getInitialPreferences);
  const { locale, theme } = preferences;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "fa" ? "rtl" : "ltr";
    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    document
      .getElementById("theme-color")
      ?.setAttribute("content", theme === "dark" ? "#08090C" : "#F5F5F2");

    persistPreferences(preferences);
  }, [locale, preferences, theme]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setPreferences((current) => ({ ...current, locale: nextLocale }));
  }, []);

  const toggleLocale = useCallback(() => {
    setPreferences((current) => ({
      ...current,
      locale: current.locale === "en" ? "fa" : "en",
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPreferences((current) => ({
      ...current,
      theme: current.theme === "dark" ? "light" : "dark",
    }));
  }, []);

  const value = useMemo(
    () => ({
      locale,
      theme,
      direction: locale === "fa" ? ("rtl" as const) : ("ltr" as const),
      setLocale,
      toggleLocale,
      toggleTheme,
    }),
    [locale, setLocale, theme, toggleLocale, toggleTheme],
  );

  return (
    <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
  );
}
