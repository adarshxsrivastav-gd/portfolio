"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import Testimonials from "./Testimonials";
import { useLanguage } from "./LanguageProvider";

export default function Experience() {
  const { t } = useLanguage();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative z-10 min-h-[500px] bg-[#FAF8F5] dark:bg-[#080808] px-6 sm:px-8 py-24 md:py-32 text-[#16150F] dark:text-[#F5F5F7] md:px-24 border-b border-black/[0.08] dark:border-white/[0.10] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-20 md:gap-24">
          {/* Work Experience Timeline */}
          <div className="w-full">
            <div className="mb-12 flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C2410C]/25 dark:border-[#FF6B00]/25 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 text-[#C2410C] dark:text-[#FF6B00]">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-1">
                  Career Progression · ~2 Years 7 Months
                </p>
                <h3 className="text-3xl font-bold tracking-tight md:text-5xl text-[#16150F] dark:text-[#F5F5F7]">
                  {t("experience.heading")}
                </h3>
              </div>
            </div>

            <div
              ref={timelineRef}
              className="relative space-y-12 border-l border-black/[0.12] dark:border-white/[0.12] pl-7 sm:pl-9 ml-2"
            >
              {/* Animated scroll-driven progress accent along timeline */}
              <motion.div
                style={{ scaleY: lineScaleY, originY: 0 }}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 -left-[1px] w-[2px] bg-[#C2410C] dark:bg-[#FF6B00]"
              />

              {/* Role 1: Gyandhara */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 sm:p-8"
              >
                <div className="absolute -left-[35px] sm:-left-[43px] top-8 h-3.5 w-3.5 rounded-full bg-[#C2410C] dark:bg-[#FF6B00] border-2 border-[#FAF8F5] dark:border-[#080808]" />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold tracking-widest text-[#C2410C] dark:text-[#FF6B00] uppercase">
                    {t("exp.job1.period")}
                  </span>
                  <span className="rounded-full border border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#202024] px-3 py-0.5 text-[11px] font-semibold text-[#52504A] dark:text-[#A1A1AA]">
                    Brand Ownership &amp; AI Campaigns
                  </span>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-[#16150F] dark:text-[#F5F5F7]">
                  {t("exp.job1.title")}
                </h4>
                <p className="mt-1 mb-5 text-base sm:text-lg font-medium text-[#52504A] dark:text-[#A1A1AA]">
                  {t("exp.job1.company")}{" "}
                  <span className="text-sm font-normal text-[#777780]">
                    {t("exp.job1.companySuffix")}
                  </span>
                </p>
                <ul className="list-disc space-y-2 pl-5 text-sm sm:text-base text-[#52504A] dark:text-[#A1A1AA]">
                  <li>{t("exp.job1.bullet1")}</li>
                  <li>{t("exp.job1.bullet2")}</li>
                  <li>{t("exp.job1.bullet3")}</li>
                  <li>{t("exp.job1.bullet4")}</li>
                  <li>{t("exp.job1.bullet5")}</li>
                  <li>{t("exp.job1.bullet6")}</li>
                  <li>{t("exp.job1.bullet7")}</li>
                  <li>{t("exp.job1.bullet8")}</li>
                </ul>
              </motion.div>

              {/* Role 2: Centurion Senior */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
                className="relative rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 sm:p-8"
              >
                <div className="absolute -left-[35px] sm:-left-[43px] top-8 h-3.5 w-3.5 rounded-full bg-[#52504A] dark:bg-[#A1A1AA] border-2 border-[#FAF8F5] dark:border-[#080808]" />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold tracking-widest text-[#C2410C] dark:text-[#FF6B00] uppercase">
                    {t("exp.job2.period")}
                  </span>
                  <span className="rounded-full border border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#202024] px-3 py-0.5 text-[11px] font-semibold text-[#52504A] dark:text-[#A1A1AA]">
                    Team Leadership · +40% Efficiency
                  </span>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-[#16150F] dark:text-[#F5F5F7]">
                  {t("exp.job2.title")}
                </h4>
                <p className="mt-1 mb-5 text-base sm:text-lg font-medium text-[#52504A] dark:text-[#A1A1AA]">
                  {t("exp.job2.company")}
                </p>
                <ul className="list-disc space-y-2 pl-5 text-sm sm:text-base text-[#52504A] dark:text-[#A1A1AA]">
                  <li>{t("exp.job2.bullet1")}</li>
                  <li>{t("exp.job2.bullet2")}</li>
                  <li>{t("exp.job2.bullet3")}</li>
                  <li>{t("exp.job2.bullet4")}</li>
                </ul>
              </motion.div>

              {/* Role 3: Centurion Junior */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
                className="relative rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 sm:p-8"
              >
                <div className="absolute -left-[35px] sm:-left-[43px] top-8 h-3.5 w-3.5 rounded-full bg-[#52504A] dark:bg-[#A1A1AA] border-2 border-[#FAF8F5] dark:border-[#080808]" />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold tracking-widest text-[#C2410C] dark:text-[#FF6B00] uppercase">
                    {t("exp.job3.period")}
                  </span>
                  <span className="rounded-full border border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#202024] px-3 py-0.5 text-[11px] font-semibold text-[#52504A] dark:text-[#A1A1AA]">
                    High-Volume Digital &amp; Motion
                  </span>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-[#16150F] dark:text-[#F5F5F7]">
                  {t("exp.job3.title")}
                </h4>
                <p className="mt-1 mb-5 text-base sm:text-lg font-medium text-[#52504A] dark:text-[#A1A1AA]">
                  {t("exp.job3.company")}
                </p>
                <ul className="list-disc space-y-2 pl-5 text-sm sm:text-base text-[#52504A] dark:text-[#A1A1AA]">
                  <li>{t("exp.job3.bullet1")}</li>
                  <li>{t("exp.job3.bullet2")}</li>
                  <li>{t("exp.job3.bullet3")}</li>
                  <li>{t("exp.job3.bullet4")}</li>
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Testimonials (auto-hidden when placeholders are unfilled) */}
          <Testimonials />

          {/* Education */}
          <div className="w-full">
            <div className="mb-10 flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C2410C]/25 dark:border-[#FF6B00]/25 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 text-[#C2410C] dark:text-[#FF6B00]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-bold tracking-tight md:text-5xl text-[#16150F] dark:text-[#F5F5F7]">
                {t("education.heading")}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 sm:p-7"
              >
                <p className="text-xs font-bold tracking-widest text-[#C2410C] dark:text-[#FF6B00] uppercase mb-2">
                  {t("edu.degree1.period")}
                </p>
                <h4 className="text-xl font-bold text-[#16150F] dark:text-[#F5F5F7]">
                  {t("edu.degree1.title")}
                </h4>
                <p className="mt-1 text-base font-medium text-[#52504A] dark:text-[#A1A1AA]">
                  {t("edu.degree1.institution")}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 sm:p-7"
              >
                <p className="text-xs font-bold tracking-widest text-[#C2410C] dark:text-[#FF6B00] uppercase mb-2">
                  {t("edu.degree2.period")}
                </p>
                <h4 className="text-xl font-bold text-[#16150F] dark:text-[#F5F5F7]">
                  {t("edu.degree2.title")}
                </h4>
                <p className="mt-1 text-base font-medium text-[#52504A] dark:text-[#A1A1AA]">
                  {t("edu.degree2.institution")}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
