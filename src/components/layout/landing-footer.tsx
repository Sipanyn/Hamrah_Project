import GlassButton from "../button/glass-button";
import CompactFooter from "./compact-footer";
import { usePreferences } from "../../preferences/preferences-context";
import styles from "./landing-footer.module.css";

const copy = {
  en: {
    heading: "Have an idea?",
    subheading: "Let’s make it shine.",
    contact: "Get in touch",
  },
  fa: {
    heading: "ایده‌ای داری؟",
    subheading: "بیا با هم بهش نور بدیم.",
    contact: "با ما در تماس باش",
  },
};

export default function LandingFooter() {
  const { locale, direction } = usePreferences();
  const t = copy[locale];

  return (
    <footer dir={direction} className="text-[var(--text)]">
      <section id="contact" className={`${styles.footerHorizon} relative isolate overflow-hidden border-t border-[var(--border)] px-6 py-14 text-center sm:px-10 sm:py-16`}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-35 [background-image:radial-gradient(1px_1px_at_12%_52%,rgba(255,255,255,.7)_50%,transparent),radial-gradient(1px_1px_at_74%_32%,rgba(255,255,255,.6)_50%,transparent),radial-gradient(1px_1px_at_91%_68%,rgba(255,255,255,.55)_50%,transparent)]" />
        <div aria-hidden="true" className={`${styles.footerPlanet} absolute -bottom-[15rem] left-1/2 -z-10 h-[22rem] w-[150%] -translate-x-1/2 rounded-[50%] border-t border-cosmic-blue/60`} />
        <p className="text-xl font-medium text-[var(--text)] sm:text-2xl" dir={direction}>{t.heading}</p>
        <p className="mt-1 text-base text-[var(--text-secondary)] sm:text-lg" dir={direction}>{t.subheading}</p>
        <GlassButton to="/#contact" size="sm" className="mt-5 text-[10px] no-underline sm:text-[11px]">
          {t.contact}<span aria-hidden="true">→</span>
        </GlassButton>
      </section>

      <CompactFooter />
    </footer>
  );
}
