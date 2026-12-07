type AvailableBadgeProps = {
  locale: "en" | "fa";
  className?: string;
};

export default function AvailableBadge({ locale, className = "" }: AvailableBadgeProps) {
  const label = locale === "fa" ? "آماده‌ی همکاری" : "Available for collaboration";

  return (
    <span
      className={`inline-flex w-fit items-center rounded-pill border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 ${className}`}
    >
      {label}
    </span>
  );
}
