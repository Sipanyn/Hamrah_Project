export const labels = {
  en: { home: "Home", team: "Team", projects: "Projects", journal: "Journal", contact: "Contact",
    light: "Switch to light mode", dark: "Switch to dark mode", menu: "Toggle navigation",
    english: "Switch to English", persian: "Switch to Persian",
    palette: "Open command palette (Ctrl+K)" },
  fa: { home: "خانه", team: "تیم", projects: "پروژه‌ها", journal: "یادداشت‌ها", contact: "تماس",
    light: "رفتن به حالت روشن", dark: "رفتن به حالت تاریک", menu: "نمایش منو",
    english: "تغییر زبان به انگلیسی", persian: "تغییر زبان به فارسی",
    palette: "باز کردن پالت فرمان (Ctrl+K)" },
} as const;

export const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative whitespace-nowrap py-2 text-[12px] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:bg-nova-orange after:transition-transform ${isActive ? "text-[var(--text)] after:scale-x-100" : "text-[var(--text-secondary)] after:scale-x-0 hover:text-[var(--text)] hover:after:scale-x-100"}`;
