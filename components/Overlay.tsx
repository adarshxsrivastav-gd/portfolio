"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function Overlay() {
  const { scrollYProgress } = useScroll();
  const { t } = useLanguage();

  // Unified fade out on scroll to keep text grouped into the Hero viewport
  const globalOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const globalY = useTransform(scrollYProgress, [0, 0.15], [0, -40]);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex h-screen w-full flex-col justify-center overflow-hidden px-6 sm:px-12 md:px-24">
      {/* THE ONLY GRADIENT ON THE ENTIRE WEBSITE: Subtle top-left radial glow behind Hero */}
      <div 
        className="pointer-events-none absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full blur-[140px] transition-opacity duration-500 bg-[#FF7A18]/[0.06] dark:bg-[#FF7A18]/[0.12]" 
      />

      <motion.div style={{ opacity: globalOpacity, y: globalY }} className="relative flex h-full w-full items-center justify-center transform-gpu will-change-[opacity,transform]">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center justify-center text-center px-4 max-w-5xl"
        >
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl text-[#F2F0ED] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            Adarsh Srivastav.
          </h1>
          <p className="mt-6 text-lg tracking-wide text-[#E6E3DD] sm:text-2xl md:text-3xl font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.75)]">
            {t("hero.subtitle")} <span className="text-[#FF7A18] font-normal">|</span> {t("hero.subtitleRight")}
          </p>

          <div className="mt-8 flex justify-center pointer-events-auto">
            <a
              href="#selected-work"
              className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#C2410C] hover:bg-[#9A3412] dark:bg-[#FF7A18] dark:hover:bg-[#FF9147] text-white dark:text-[#0B0B0C] px-5 py-2.5 text-[15px] font-bold transition-colors duration-200 ease-out shadow-xs select-none"
            >
              <span>{t("hero.cta")}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-[3px]" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
