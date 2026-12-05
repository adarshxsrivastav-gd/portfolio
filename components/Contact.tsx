"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, Download } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { TranslationKey } from "@/lib/i18n";

export default function Contact() {
  const { t, lang } = useLanguage();

  const NAV_LINKS: { labelKey: TranslationKey; href: string }[] = [
    { labelKey: "contact.nav.about", href: "#about" },
    { labelKey: "contact.nav.experience", href: "#experience" },
    { labelKey: "contact.nav.skills", href: "#skills" },
    { labelKey: "contact.nav.expertise", href: "#design-expertise" },
    { labelKey: "contact.nav.contact", href: "#contact" },
  ];

  const CONTACT_CARDS: {
    icon: React.ReactNode;
    titleKey: TranslationKey;
    value: string;
    href: string | null;
    external?: boolean;
  }[] = [
    {
      icon: <Mail className="h-6 w-6" />,
      titleKey: "contact.email.title",
      value: "adarshxsrivastav@gmail.com",
      href: "mailto:adarshxsrivastav@gmail.com?subject=Project%20Inquiry&body=Hi%20Adarsh%2C%20I%20would%20like%20to%20work%20with%20you.",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      titleKey: "contact.phone.title",
      value: "+91-7270871614",
      href: "https://wa.me/917270871614?text=Hi%20Adarsh%2C%20I%20want%20to%20connect%20with%20you.",
      external: true,
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      titleKey: "contact.location.title",
      value: t("contact.location.value"),
      href: null,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#FAF8F5] transition-colors duration-300 dark:bg-[#0B0B0C] px-6 sm:px-8 py-24 text-[#16150F] dark:text-[#F2F0ED] md:px-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Clean Theme-Aware Closing CTA Banner */}
        <motion.div
          className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#141416] border border-black/[0.08] dark:border-white/[0.08] p-8 sm:p-12 md:p-16 mb-20 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="pointer-events-none hidden dark:block absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#FF6B00]/10 blur-[80px]" />
          <div className="pointer-events-none hidden dark:block absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#FF6B00]/10 blur-[80px]" />

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight text-[#16150F] dark:text-[#F2F0ED] relative z-10">
            {lang === "hi" ? (
              t("contact.cta.heading")
            ) : (
              <>
                Ready to build what’s{" "}
                <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
                  next
                </span>
                ?
              </>
            )}
          </h2>
          <p className="text-base md:text-lg text-[#52504A] dark:text-[#A1A1AA] max-w-2xl mx-auto mb-9 relative z-10 leading-relaxed font-normal">
            {t("contact.cta.body")}
          </p>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:adarshxsrivastav@gmail.com?subject=Opportunity%20%2F%20Project%20Inquiry&body=Hi%20Adarsh%2C%20I%20would%20like%20to%20connect%20with%20you."
              className="group relative inline-flex h-[48px] items-center gap-2 rounded-full bg-[#C2410C] hover:bg-[#9A3412] dark:bg-[#FF6B00] dark:hover:bg-[#FF914D] text-white dark:text-[#080808] px-7 py-3 text-base font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            >
              <span>{t("contact.cta.primary")}</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-[3px]"
              />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex h-[48px] items-center gap-2 rounded-full border border-black/[0.12] dark:border-white/[0.12] bg-[#FAF8F5] dark:bg-[#0B0B0C] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-[#16150F] dark:text-[#F2F0ED] px-6 py-3 text-base font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            >
              <Download size={18} className="text-[#C2410C] dark:text-[#FF6B00]" />
              <span>{t("contact.cta.resume")}</span>
            </a>
          </div>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {CONTACT_CARDS.map((card, i) => (
            <motion.div
              key={card.titleKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="editorial-card-hover rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] p-6 transition-all"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-[#C2410C]/20 dark:border-[#FF6B00]/20 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 text-[#C2410C] dark:text-[#FF6B00]">
                {card.icon}
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B6862] dark:text-[#8A8A8F]">
                {t(card.titleKey)}
              </h3>
              {card.href ? (
                <a
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="mt-1 inline-block text-sm md:text-base font-medium text-[#16150F] dark:text-[#F2F0ED] hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors break-all"
                >
                  {card.value}
                </a>
              ) : (
                <p className="mt-1 text-sm md:text-base font-medium text-[#16150F] dark:text-[#F2F0ED]">
                  {card.value}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Links & Copyright */}
        <motion.div
          className="border-t border-black/[0.08] dark:border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h4 className="text-2xl font-bold tracking-tight text-[#16150F] dark:text-[#F2F0ED] mb-2">
                Adarsh Srivastav
              </h4>
              <p className="text-sm text-[#52504A] dark:text-[#A1A1AA] mb-4 max-w-xs">
                {t("contact.footer.tagline")}
              </p>
              <p className="text-xs font-medium text-[#C2410C] dark:text-[#FF6B00]">
                {t("contact.footer.availability")}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-[#16150F] dark:text-[#F2F0ED] mb-4">
                {t("contact.footer.quickLinks")}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#52504A] dark:text-[#A1A1AA]">
                {NAV_LINKS.map((link) => (
                  <li key={link.labelKey}>
                    <a
                      href={link.href}
                      className="hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors"
                    >
                      {t(link.labelKey)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-[#16150F] dark:text-[#F2F0ED] mb-4">
                {t("contact.footer.connectWithMe")}
              </h4>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/adarsh-srivastav-3947b3201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-[44px] w-[44px] items-center justify-center rounded-xl bg-white dark:bg-[#141416] border border-black/[0.08] dark:border-white/[0.08] transition-all duration-300 hover:-translate-y-1"
                  aria-label="LinkedIn"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[20px] w-[20px] text-[#16150F] dark:text-[#F2F0ED] transition-colors group-hover:text-[#C2410C] dark:group-hover:text-[#FF6B00]"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="mailto:adarshxsrivastav@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-[44px] w-[44px] items-center justify-center rounded-xl bg-white dark:bg-[#141416] border border-black/[0.08] dark:border-white/[0.08] transition-all duration-300 hover:-translate-y-1"
                  aria-label="Email"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[20px] w-[20px] text-[#16150F] dark:text-[#F2F0ED] transition-colors group-hover:text-[#C2410C] dark:group-hover:text-[#FF6B00]"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/917270871614"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-[44px] w-[44px] items-center justify-center rounded-xl bg-white dark:bg-[#141416] border border-black/[0.08] dark:border-white/[0.08] transition-all duration-300 hover:-translate-y-1"
                  aria-label="WhatsApp"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[20px] w-[20px] text-[#16150F] dark:text-[#F2F0ED] transition-colors group-hover:text-[#C2410C] dark:group-hover:text-[#FF6B00]"
                  >
                    <path d="M12.031 0C5.394 0 0 5.394 0 12.031c0 2.126.554 4.195 1.605 6L.044 24l6.113-1.605A11.956 11.956 0 0012.031 24c6.636 0 12.032-5.395 12.032-12.031S18.667 0 12.031 0zm0 22.015c-1.802 0-3.565-.486-5.115-1.405l-.367-.217-3.8.997 1.015-3.705-.238-.38A10.027 10.027 0 012.016 12.03C2.016 6.502 6.503 2.015 12.031 2.015S22.045 6.502 22.045 12.03c0 5.528-4.487 10.015-10.014 10.015zm5.514-7.53c-.302-.152-1.787-.883-2.064-.984-.277-.101-.48-.152-.68.152-.202.304-.78 1.014-.956 1.217-.177.203-.354.228-.656.076-1.554-.78-2.6-1.433-3.606-3.18-.178-.303.242-.294.624-.962.076-.153.038-.28-.038-.432-.075-.152-.68-1.642-.932-2.25-.246-.593-.496-.512-.68-.521h-.58c-.202 0-.53.076-.807.38-.277.304-1.059 1.038-1.059 2.532 0 1.494 1.084 2.937 1.236 3.14.152.203 2.14 3.268 5.186 4.582 2.053.886 2.766.758 3.27.633.563-.14 1.787-.73 2.04-1.433.252-.704.252-1.306.176-1.433-.075-.127-.277-.203-.58-.355z" />
                  </svg>
                </a>
                <a
                  href="https://www.behance.net/adarshsrivastav"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-[44px] w-[44px] items-center justify-center rounded-xl bg-white dark:bg-[#141416] border border-black/[0.08] dark:border-white/[0.08] transition-all duration-300 hover:-translate-y-1"
                  aria-label="Behance"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[20px] w-[20px] text-[#16150F] dark:text-[#F2F0ED] transition-colors group-hover:text-[#C2410C] dark:group-hover:text-[#FF6B00]"
                  >
                    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-black/[0.08] dark:border-white/[0.08] pt-8 text-center">
            <p className="text-xs text-[#6B6862] dark:text-[#8A8A8F]">
              {t("contact.footer.copyright")}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
