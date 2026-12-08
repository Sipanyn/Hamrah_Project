import { Link } from "react-router";
import { usePreferences } from "@/preferences/use-preferences";

export default function BrandLogo() {
  const { theme } = usePreferences();

  return (
    <Link
      to="/"
      aria-label="NOVA home"
      className="block h-4 w-26 shrink-0 overflow-hidden text-(--text) no-underline sm:h-5 sm:w-33"
    >
      
      <img
        src={theme === "dark" ? "/images/Nova-logo-dark.webp" : "/images/Nova-logo-light.webp"}
        alt="NOVA"
        className="block h-4 w-full object-contain sm:h-5"
      />
    </Link>
  );
}
