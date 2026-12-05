"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, Download, Linkedin } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { TranslationKey } from "@/lib/i18n";

export default function Contact() {
  const { t } = useLanguage();

  const FOOTER_NAV = [
    { num: "01", label: "Selected Work", href: "#selected-work" },
    { num: "02", label: "Beyond Execution", href: "#beyond-execution" },
    { num: "03", label: t("contact.nav.experience"), href: "#experience" },
    { num: "04", label: "My Progress", href: "#my-progress" },
    { num: "05", label: "Creative Tech & Tools", href: "#innovation-lab" },
    { num: "06", label: t("contact.nav.about"), href: "#about" },
    { num: "07", label: "AI Films & Ads", href: "/ai-ad-films" },
  ];

  const CONTACT_CARDS: {
    icon: React.ReactNode;
    titleKey: TranslationKey;
    value: string;
    href: string | null;
    external?: boolean;
  }[] = [
    {
      icon: <Mail className="h-5 w-5" />,
      titleKey: "contact.email.title",
      value: "adarshxsrivastav@gmail.com",
      href: "mailto:adarshxsrivastav@gmail.com?subject=Role%20%2F%20Opportunity%20Inquiry&body=Hi%20Adarsh%2C%20I%20would%20like%20to%20discuss%20an%20opportunity%20with%20you.",
    },
    {
      icon: <Phone className="h-5 w-5" />,
      titleKey: "contact.phone.title",
      value: "+91-7270871614",
      href: "https://wa.me/917270871614?text=Hi%20Adarsh%2C%20I%20would%20like%20to%20discuss%20an%20opportunity.",
      external: true,
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      titleKey: "contact.location.title",
      value: t("contact.location.value"),
      href: null,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative z-10 overflow-hidden border-t border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#080808] px-6 sm:px-8 py-24 text-[#16150F] dark:text-[#F5F5F7] md:px-24 transition-colors duration-300"
    >
      {/* Subtle atmospheric lower ember horizon in dark mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-x-0 bottom-0 h-[360px] bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,107,0,0.16)_0%,rgba(8,8,8,0)_68%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Oversized Editorial Closing CTA Block (Contrast Ivory card on Obsidian / Obsidian card on Light) */}
        <motion.div
          className="relative overflow-hidden rounded-[24px] bg-[#16150F] dark:bg-[#F2F0E9] text-[#F5F5F7] dark:text-[#16150F] border border-black/[0.10] dark:border-white/[0.15] p-8 sm:p-12 md:p-16 mb-20 text-center shadow-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="mb-4 flex justify-center">
            <span className="inline-block rounded-full border border-[#FF914D]/30 dark:border-[#C2410C]/25 bg-[#FF914D]/10 dark:bg-[#C2410C]/10 px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#FF914D] dark:text-[#C2410C]">
              Open to Leadership Roles · Relocation Ready
            </span>
          </div>

          <h2 className="font-heading text-[clamp(2.25rem,5vw,4.5rem)] font-bold tracking-tight leading-[1.06] mb-6 relative z-10">
            Ready to build what’s{" "}
            <span className="font-serif-italic font-normal text-[#FF914D] dark:text-[#C2410C]">
              next
            </span>
            ?
          </h2>

          <p className="text-base md:text-lg text-[#D4D4D8] dark:text-[#42403B] max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed font-normal">
            {t("contact.cta.body")}
          </p>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href="mailto:adarshxsrivastav@gmail.com?subject=Leadership%20Role%20%2F%20Opportunity%20Inquiry&body=Hi%20Adarsh%2C%20I%20would%20like%20to%20connect%20regarding%20a%20role%20or%20opportunity."
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#FF6B00] hover:bg-[#FF914D] dark:bg-[#C2410C] dark:hover:bg-[#9A3412] text-[#080808] dark:text-white px-7 py-3.5 text-sm sm:text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF914D]"
            >
              <span>{t("contact.cta.opportunity")}</span>
              <ArrowRight size={17} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/20 dark:border-black/15 bg-white/10 dark:bg-white hover:bg-white/20 dark:hover:bg-black/5 text-white dark:text-[#16150F] px-6 py-3.5 text-sm sm:text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            >
              <Download size={17} className="text-[#FF914D] dark:text-[#C2410C]" />
              <span>{t("contact.cta.resume")}</span>
            </a>

            <a
              href="https://www.linkedin.com/in/adarsh-srivastav-3947b3201"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 dark:border-black/15 bg-transparent hover:bg-white/10 dark:hover:bg-black/5 text-white dark:text-[#16150F] px-5 py-3.5 text-sm sm:text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            >
              <Linkedin size={17} className="text-[#FF914D] dark:text-[#C2410C]" />
              <span>{t("contact.cta.linkedin")}</span>
            </a>

            <a
              href="#selected-work"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3.5 text-sm sm:text-base font-semibold text-[#D4D4D8] dark:text-[#42403B] hover:text-white dark:hover:text-[#16150F] transition-colors"
            >
              <span>Explore My Work</span>
            </a>
          </div>
        </motion.div>

        {/* Direct Contact Strip */}
        <div className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CONTACT_CARDS.map((card, i) => (
            <motion.div
              key={card.titleKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#C2410C]/20 dark:border-[#FF6B00]/25 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 text-[#C2410C] dark:text-[#FF6B00]">
                {card.icon}
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#6B6862] dark:text-[#8A8A8F]">
                {t(card.titleKey)}
              </h3>
              {card.href ? (
                <a
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="mt-1.5 inline-block text-sm sm:text-base font-semibold text-[#16150F] dark:text-[#F5F5F7] hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors break-all"
                >
                  {card.value}
                </a>
              ) : (
                <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#16150F] dark:text-[#F5F5F7]">
                  {card.value}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Recruitment Footer: Left Brand Positioning + Right Numbered Navigation Rows */}
        <div className="border-t border-black/[0.08] dark:border-white/[0.10] pt-12 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
              Adarsh{" "}
              <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
                Srivastav
              </span>
              .
            </h4>
            <p className="text-sm text-[#52504A] dark:text-[#A1A1AA] max-w-md leading-relaxed">
              {t("contact.footer.tagline")}
            </p>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF6B00]">
              {t("contact.footer.availability")}
            </p>
            <p className="text-xs text-[#6B6862] dark:text-[#8A8A8F] pt-2">
              {t("contact.footer.copyright")} · Built with AI. Directed by Me.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6B6862] dark:text-[#8A8A8F] mb-3">
              Navigation Index
            </p>
            <div className="divide-y divide-black/[0.08] dark:divide-white/[0.10] border-y border-black/[0.08] dark:border-white/[0.10]">
              {FOOTER_NAV.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  className="group flex items-center justify-between py-3 text-sm font-medium text-[#16150F] dark:text-[#F5F5F7] hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <ArrowRight className="h-3.5 w-3.5 text-[#C2410C] dark:text-[#FF6B00] transition-transform duration-200 group-hover:translate-x-1" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-xs text-[#6B6862] dark:text-[#8A8A8F]">
                    {item.num}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
