import GlassButton from "../button/glass-button";
import { usePreferences } from "../../preferences/preferences-context";
import styles from "./contact.module.css";

const copy = {
  en: {
    heading: "Have an idea?",
    subheading: "Let's make it shine.",
    contact: "Get in Touch",
    arrow: "→",
  },
  fa: {
    heading: "ایده‌ای داری؟",
    subheading: "بیا با هم بهش نور بدیم",
    contact: "با ما در تماس باش",
    arrow: "←",
  },
};

const Contact = (): React.ReactElement => {
  const { locale, direction } = usePreferences();
  const t = copy[locale];

  return (
    <section
      id="contact"
      dir={direction}
      aria-labelledby="have-idea-heading"
      className={`${styles.haveIdea} border-t border-[var(--border)]`}
    >
      <div aria-hidden="true" className={styles.horizon} />
      <div aria-hidden="true" className={styles.veil} />
      <div aria-hidden="true" className={styles.stars} />
      <div aria-hidden="true" className={styles.glow} />

      <div className={styles.content}>
        <h2 id="have-idea-heading" className={styles.heading} dir={direction}>
          {t.heading}
        </h2>
        <p className={styles.subheading} dir={direction}>
          {t.subheading}
        </p>
        <div className={styles.actions}>
          <GlassButton to="/#contact" size="sm" className="no-underline">
            {t.contact}
            <span className="ms-3" aria-hidden="true">
              {" "}
              {t.arrow}
            </span>
          </GlassButton>
        </div>
      </div>
    </section>
  );
};

export default Contact;
