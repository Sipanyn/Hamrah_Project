import { useEffect, useState, type FormEvent } from "react";
import { usePreferences } from "../../preferences/preferences-context";
import GlassButton from "../../components/button/glass-button";
import TextInput from "../../components/input/text-input";
import TextareaInput from "../../components/input/textarea-input";
import styles from "./contact-us.module.css";

const copy = {
  en: {
    titleStart: "Let’s Stay",
    titleEnd: "in Touch.",
    description: "Have a question, a collaboration idea,",
    descriptionNext: "or just want to say hi? We’d love to hear from you.",
    name: "Your Name",
    email: "Your Email",
    subject: "Subject",
    message: "Your Message...",
    send: "Send Message",
    sending: "Sending your message…",
    success: "Thanks! Your message has been sent.",
    error: "Your message could not be sent. Please try again.",
  },
  fa: {
    titleStart: "با ما در",
    titleEnd: "ارتباط باشید!",
    description: "سؤالی دارید یا ایده‌ای برای همکاری؟",
    descriptionNext: "یا فقط می‌خواهید سلامی بکنید؟ خوشحال می‌شویم از شما بشنویم.",
    name: "نام شما",
    email: "ایمیل شما",
    subject: "موضوع",
    message: "پیام شما...",
    send: "ارسال پیام",
    sending: "در حال ارسال پیام…",
    success: "ممنون! پیام شما ارسال شد.",
    error: "ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید.",
  },
};

function FieldIcon({ kind }: { kind: "name" | "email" | "subject" | "message" }) {
  const paths = {
    name: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20v-1.5a7 7 0 0 1 14 0V20z" /></>,
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    subject: <><path d="M20.6 13.4 12 22H3v-9l8.6-8.6a2 2 0 0 1 2.8 0l6.2 6.2a2 2 0 0 1 0 2.8Z" /><circle cx="8" cy="9" r="1" /></>,
    message: <><path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4 4 16.5Z" /><path d="m14.8 5.7 3.5 3.5" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[kind]}
    </svg>
  );
}

export default function ContactUs(): React.ReactElement {
  const { locale, direction } = usePreferences();
  const t = copy[locale];
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    if (submitState !== "success" && submitState !== "error") return;

    const timeout = window.setTimeout(() => setSubmitState("idle"), 5000);
    return () => window.clearTimeout(timeout);
  }, [submitState]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setSubmitState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Contact request failed");

      form.reset();
      setSubmitState("success");
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <>
    <section className={styles.page} dir={direction} aria-labelledby="contact-title">
      <div className={styles.background} aria-hidden="true" />
      <div className={styles.content}>
        <div className={styles.layout} dir={direction}>
          <div
            className={`${styles.intro} ${locale === "fa" ? styles.introLowered ?? "" : ""}`}
            dir={direction}
          >
            <h1 className={styles.title} id="contact-title">
              <span className={styles.titleLine}>{t.titleStart}</span>
              <span className={`${styles.titleLine} ${styles.highlight}`}>{t.titleEnd}</span>
            </h1>
            <p className={styles.description}>
              {t.description}<br className={styles.desktopBreak} /> {t.descriptionNext}
            </p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} dir={direction}>
            <div className={styles.fields} dir="ltr">
              <TextInput
                aria-label={t.name}
                autoComplete="name"
                dir={direction}
                icon={<FieldIcon kind="name" />}
                name="name"
                placeholder={t.name}
                required
              />
              <TextInput
                aria-label={t.email}
                autoComplete="email"
                dir={direction}
                icon={<FieldIcon kind="email" />}
                name="email"
                placeholder={t.email}
                required
                type="email"
              />
              <TextInput
                aria-label={t.subject}
                className={styles.fullWidth ?? ""}
                dir={direction}
                icon={<FieldIcon kind="subject" />}
                name="subject"
                placeholder={t.subject}
                required
              />
              <TextareaInput
                aria-label={t.message}
                className={styles.fullWidth ?? ""}
                dir={direction}
                icon={<FieldIcon kind="message" />}
                name="message"
                placeholder={t.message}
                rows={4}
              />
            </div>
            <div className={styles.actions}>
              <GlassButton type="submit" size="lg" className={styles.submit ?? ""} disabled={submitState === "sending"}>
                {submitState === "sending" ? t.sending : t.send}
              </GlassButton>
            </div>
          </form>
        </div>
      </div>
    </section>
    {(submitState === "success" || submitState === "error") && (
      <div
        className={`${styles.toast} ${submitState === "success" ? styles.toastSuccess : styles.toastError}`}
        role={submitState === "error" ? "alert" : "status"}
        aria-live={submitState === "error" ? "assertive" : "polite"}
        dir={direction}
      >
        {submitState === "success" ? t.success : t.error}
      </div>
    )}
    </>
  );
}
