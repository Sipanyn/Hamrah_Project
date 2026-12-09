import { useEffect, useRef, useState } from "react";
import GlassButton from "@/components/button/glass-button";
import { usePreferences } from "@/preferences/preferences-context";
import styles from "./contact.module.css";

const copy = {
  en: {
    heading: "Have an idea?",
    subheading: "Let's make it shine",
    contact: "Get in Touch",
  },
  fa: {
    heading: "ایده‌ای داری؟",
    subheading: "بیا با هم بهش نور بدیم",
    contact: "با ما در تماس باش",
  },
};

const Contact = (): React.ReactElement => {
  const { locale, direction } = usePreferences();
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const t = copy[locale];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || hasEntered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      dir={direction}
      aria-labelledby="have-idea-heading"
      className={`${styles.haveIdea} ${hasEntered ? styles.visible : ""} border-t border-(--border)`}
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
          <GlassButton to="/contact" size="md" className="no-underline">
            {t.contact}
          </GlassButton>
        </div>
      </div>
    </section>
  );
};

export default Contact;
