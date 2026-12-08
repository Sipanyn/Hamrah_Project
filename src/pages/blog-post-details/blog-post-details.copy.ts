export const copy = {
  en: { back: "Back to Journal", minutes: (n: number) => `${n} min read`, related: "Related Posts",
    loading: "Loading article...", error: "The article could not be loaded. Please try again later." },
  fa: { back: "بازگشت به ژورنال", minutes: (n: number) => `${n.toLocaleString("fa-IR")} دقیقه مطالعه`,
    related: "یادداشت‌های مرتبط", notFoundTitle: "یادداشت پیدا نشد",
    notFoundText: "این یادداشت وجود ندارد یا جابه‌جا شده است.", loading: "در حال بارگذاری یادداشت...",
    error: "بارگذاری یادداشت ممکن نشد. لطفاً بعداً دوباره تلاش کن." },
} as const;
