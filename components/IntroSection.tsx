"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

export default function IntroSection() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="intro-heading"
      className="relative z-10 bg-[#FAF8F5] dark:bg-[#080808] text-[#16150F] dark:text-[#F5F5F7] px-6 sm:px-8 py-20 md:py-28 md:px-24 border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="inline-flex items-center rounded-full border border-[#C2410C]/25 dark:border-[#FF6B00]/25 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF6B00]">
            Multidisciplinary Creative &amp; Marketing Professional
          </p>

          <h2
            id="intro-heading"
            className="font-heading text-[clamp(2rem,4.4vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-[#16150F] dark:text-[#F5F5F7]"
          >
            A creative{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              mind
            </span>
            . A strategic{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              vision
            </span>
            . A business{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              approach
            </span>
            .
          </h2>

          <p className="max-w-3xl text-base sm:text-lg md:text-xl leading-[1.65] text-[#52504A] dark:text-[#A1A1AA] font-normal">
            {t("intro.body")}
          </p>

          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#6B6862] dark:text-[#8A8A8F]">
            Strategy · Creative Direction · Production · AI Innovation
          </p>
        </motion.div>
      </div>
    </section>
  );
}
