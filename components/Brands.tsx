"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

const BRANDS = [
  { id: 1, name: "Gyandhara Industries", category: "FMCG & Dairy Nutrition" },
  { id: 2, name: "Apollo Hospitals", categoryKey: "brands.apollo.category" },
  { id: 3, name: "Medanta Hospitals", categoryKey: "brands.medanta.category" },
  { id: 4, name: "Centurion Defence Academy", category: "Education & National Campaigns" },
  { id: 5, name: "Shudh Dairy", categoryKey: "brands.shudh.category" },
  { id: 6, name: "Orancia", categoryKey: "brands.orancia.category" },
  { id: 7, name: "Better Nutrition", category: "Biofortified Consumer Foods" },
];

export default function Brands() {
  const { t } = useLanguage();
  const marqueeBrands = [...BRANDS, ...BRANDS];

  return (
    <section
      id="brands"
      className="relative z-10 min-h-[220px] bg-[#FAF8F5] dark:bg-[#080808] py-16 md:py-20 text-[#16150F] dark:text-[#F5F5F7] overflow-hidden border-y border-black/[0.08] dark:border-white/[0.10] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-24 mb-10 md:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
            Trusted Collaborations
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight md:text-5xl text-[#16150F] dark:text-[#F5F5F7]">
            Clients &amp; <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">brands</span>.
          </h3>
        </motion.div>
      </div>

      {/* Interactive Endless Marquee Container */}
      <div className="relative w-full overflow-hidden py-4 sm:py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 md:w-32 bg-gradient-to-r from-[#FAF8F5] dark:from-[#080808] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 md:w-32 bg-gradient-to-l from-[#FAF8F5] dark:from-[#080808] to-transparent z-20" />

        <div className="animate-marquee-brands flex items-center select-none touch-pan-y w-max pl-4 sm:pl-8 relative flex-nowrap transform-gpu">
          {marqueeBrands.map((item, i) => {
            const isDuplicate = i >= BRANDS.length;
            const subtitle = item.categoryKey
              ? t(item.categoryKey as Parameters<typeof t>[0])
              : item.category;

            return (
              <div key={`${item.id}-${i}`} className="flex items-center flex-shrink-0">
                <div
                  aria-hidden={isDuplicate ? "true" : undefined}
                  className="group flex flex-col justify-center px-4 sm:px-6 md:px-8 py-2 transition-all duration-300"
                >
                  <span className="text-base sm:text-lg md:text-xl font-bold tracking-wide text-[#16150F] dark:text-[#F5F5F7] group-hover:text-[#C2410C] dark:group-hover:text-[#FF6B00] transition-colors whitespace-nowrap">
                    {item.name}
                  </span>
                  <span className="text-xs sm:text-sm text-[#52504A] dark:text-[#A1A1AA] transition-colors whitespace-nowrap mt-0.5 sm:mt-1">
                    {subtitle}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="h-7 sm:h-8 w-[1px] bg-black/[0.08] dark:bg-white/[0.10] mx-4 sm:mx-6 md:mx-8 flex-shrink-0 self-center"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
