"use client";

import { useSyncExternalStore } from "react";
import { useLanguage } from "./LanguageProvider";

const emptySubscribe = () => () => {};

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  if (!mounted) {
    return <div className="h-11 sm:h-9 w-[96px] flex-shrink-0" aria-hidden="true" />;
  }

  const isEn = lang === "en";

  return (
    <div
      role="group"
      aria-label={t("header.ariaChangeLanguage")}
      className="relative flex h-11 sm:h-9 w-[96px] flex-shrink-0 items-center justify-between rounded-full border border-black/[0.10] bg-black/[0.04] p-1 dark:border-white/[0.12] dark:bg-white/[0.06] select-none"
    >
      {/* Sliding pill indicator */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 w-[42px] rounded-full bg-white dark:bg-[#202024] shadow-xs transition-transform duration-200 ease-out motion-reduce:transition-none"
        style={{
          transform: isEn ? "translateX(0px)" : "translateX(44px)",
        }}
      />

      {/* English option */}
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={isEn}
        title="Switch to English"
        className={`relative z-10 flex h-full w-[42px] items-center justify-center rounded-full text-[11px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
          isEn
            ? "font-bold text-[#C2410C] dark:text-[#FF6B00]"
            : "font-semibold text-[#52504A] dark:text-[#A1A1AA] hover:text-[#16150F] dark:hover:text-[#F5F5F7]"
        }`}
      >
        EN
      </button>

      {/* Hairline Divider */}
      <span
        aria-hidden="true"
        className="pointer-events-none relative z-0 h-3.5 w-px flex-shrink-0 bg-black/[0.12] dark:bg-white/[0.12]"
      />

      {/* Hindi option */}
      <button
        type="button"
        onClick={() => setLang("hi")}
        aria-pressed={!isEn}
        aria-label="हिन्दी में बदलें"
        className={`relative z-10 flex h-full w-[42px] items-center justify-center rounded-full text-[11px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
          !isEn
            ? "font-bold text-[#C2410C] dark:text-[#FF6B00]"
            : "font-semibold text-[#52504A] dark:text-[#A1A1AA] hover:text-[#16150F] dark:hover:text-[#F5F5F7]"
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
