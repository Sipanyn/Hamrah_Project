import { Link } from "react-router";

export default function BrandLogo() {
  return (
    <Link to="/" aria-label="NOVA home" className="block h-4 w-[104px] shrink-0 overflow-hidden text-[var(--text)] no-underline sm:h-5 sm:w-[132px]">
      <img
        src="/images/Nova-logo-dark.png"
        alt="NOVA"
        className="block h-4 w-full object-contain dark:hidden sm:h-5"
      />
      <img
        src="/images/Nova-logo-light.png"
        alt="NOVA"
        className="hidden h-4 w-full object-contain dark:block sm:h-5"
      />
    </Link>
  );
}
