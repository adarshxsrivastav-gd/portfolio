"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

export default function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative z-10 min-h-[250px] bg-[#FAF8F5] text-[#16150F] transition-colors duration-300 dark:bg-[#080808] dark:text-[#F5F5F7] px-6 sm:px-8 py-24 md:py-28 md:px-24 border-b border-black/[0.08] dark:border-white/[0.10]"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
              Profile
            </p>
            <h3 className="text-3xl font-bold tracking-tight md:text-5xl text-[#16150F] dark:text-[#F5F5F7]">
              About{" "}
              <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
                me
              </span>
              .
            </h3>
          </div>

          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg md:text-xl leading-[1.75] text-[#52504A] dark:text-[#A1A1AA] font-normal">
              {t("about.body")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
