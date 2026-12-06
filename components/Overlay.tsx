"use client";

import { RefObject, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface OverlayProps {
  heroRef?: RefObject<HTMLDivElement | null>;
}

export default function Overlay({ heroRef }: OverlayProps) {
  const { scrollYProgress } = useScroll(
    heroRef
      ? {
          target: heroRef,
          offset: ["start start", "end end"],
        }
      : undefined
  );
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [isHidden, setIsHidden] = useState(false);

  // Scroll-linked downward translation & progressive fade-out over the first 45% of hero sequence
  // so the face close-up continues cleanly without obstruction.
  const globalOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3, 0.45],
    [1, 0.75, 0.4, 0]
  );
  const globalY = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3, 0.45],
    prefersReducedMotion ? [0, 0, 0, 0] : [0, 35, 70, 105]
  );

  useMotionValueEvent(globalOpacity, "change", (latest) => {
    setIsHidden(latest <= 0.02);
  });

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex h-[100dvh] w-full flex-col justify-center overflow-hidden px-6 pt-[env(safe-area-inset-top)] sm:px-12 md:px-24">
      {/* Subtle top-left radial accent glow behind Hero */}
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full blur-[140px] transition-opacity duration-500 bg-[#FF6B00]/[0.08] dark:bg-[#FF6B00]/[0.12]" />

      <motion.div
        style={{ opacity: globalOpacity, y: globalY }}
        aria-hidden={isHidden}
        className="relative flex h-full w-full items-center justify-center transform-gpu will-change-[opacity,transform]"
      >
        <div className="flex flex-col items-center justify-center text-center px-4 max-w-5xl">
          <h1 className="font-heading text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl text-[#F5F5F7] drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]">
            Adarsh Srivastav.
          </h1>
          <p className="mt-5 text-base sm:text-xl md:text-2xl tracking-wide text-[#F5F5F7] font-semibold drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)]">
            {t("hero.subtitle")}
          </p>
          <p className="mt-2.5 text-sm sm:text-base md:text-lg tracking-wide text-[#D4D4D8] font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
            {t("hero.subtitleRight")}
          </p>

          <div
            className={`mt-8 flex justify-center ${
              isHidden ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            <a
              href="#selected-work"
              tabIndex={isHidden ? -1 : 0}
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#FF6B00] hover:bg-[#FF914D] text-[#080808] px-6 py-2.5 text-[15px] font-bold transition-colors duration-200 ease-out shadow-sm select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF914D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
            >
              <span>{t("hero.cta")}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-[3px]" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
