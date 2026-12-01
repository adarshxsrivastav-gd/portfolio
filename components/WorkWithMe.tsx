"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function WorkWithMe() {
  const { t } = useLanguage();

  return (
    <section
      id="work-with-me"
      className="relative z-10 bg-[#FAF8F5] transition-colors duration-300 dark:bg-[#0B0B0C] px-6 sm:px-8 py-24 md:py-32 text-[#16150F] dark:text-[#F2F0ED] md:px-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h3 className="mb-12 md:mb-14 text-4xl font-extrabold tracking-tight md:text-5xl text-center text-[#16150F] dark:text-[#F2F0ED]">
            {t("hire.heading")}
          </h3>

          <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] p-8 sm:p-10 md:p-12 transition-all duration-300 hover:border-[#C2410C]/40 dark:hover:border-[#FF7A18]/40">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <span className="inline-block rounded-full border border-[#C2410C]/20 dark:border-[#FF7A18]/20 bg-[#C2410C]/10 dark:bg-[#FF7A18]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF7A18]">
                  {t("hire.package.price")}
                </span>

                <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#16150F] dark:text-[#F2F0ED]">
                  {t("hire.package.title")}
                </h4>

                <div className="flex items-start gap-3 text-base sm:text-lg text-[#6B6862] dark:text-[#8A8A8F] leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 mt-1 flex-shrink-0 text-[#C2410C] dark:text-[#FF7A18]" />
                  <p>{t("hire.package.included")}</p>
                </div>

                <div className="flex items-start gap-3 text-sm sm:text-base text-[#6B6862] dark:text-[#8A8A8F]">
                  <Clock className="h-5 w-5 mt-0.5 flex-shrink-0 text-[#C2410C] dark:text-[#FF7A18]" />
                  <p>{t("hire.package.delivery")}</p>
                </div>

                <p className="text-xs sm:text-sm text-[#6B6862] dark:text-[#8A8A8F] pt-1">
                  {t("hire.package.note")}
                </p>
              </div>

              <div className="flex-shrink-0">
                <a
                  href="mailto:adarshxsrivastav@gmail.com?subject=Quote%20Request%20-%20AI%20Ad%20Film%20%2F%20Reel%20Package&body=Hi%20Adarsh%2C%20I%20would%20like%20to%20get%20a%20quote%20for%20an%20AI%20ad%20film%20%2F%20reel."
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] dark:bg-[#FF7A18] dark:hover:bg-[#FF9147] text-white dark:text-[#0B0B0C] px-7 py-3.5 text-base font-bold transition-colors duration-200 ease-out shadow-xs select-none"
                >
                  <span>{t("hire.package.cta")}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-[3px]" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

