import { createContext } from "react";
import type { Locale } from "@/data/blog-types";

export type Theme = "dark" | "light";

export type PreferencesContextValue = {
  locale: Locale;
  theme: Theme;
  direction: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  toggleTheme: () => void;
};

export const PreferencesContext = createContext<PreferencesContextValue | null>(null);
