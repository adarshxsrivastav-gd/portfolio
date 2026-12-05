"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { useLanguage } from "./LanguageProvider";
import { TranslationKey } from "@/lib/i18n";

function Counter({ to }: { to: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && nodeRef.current) {
      const node = nodeRef.current;
      const isDecimal = to % 1 !== 0;
      const controls = animate(0, to, {
        duration: 1.6,
        ease: "easeOut",
        onUpdate(value) {
          node.textContent = isDecimal ? value.toFixed(1) : Math.round(value).toString();
        },
      });
      return () => controls.stop();
    }
  }, [to, inView]);

  return <span ref={nodeRef}>{to}</span>;
}

const STATS_DATA: { num: number; suffix: string; labelKey: TranslationKey }[] = [
  { num: 350, suffix: "+", labelKey: "stats.projectsCompleted" },
  { num: 2.5, suffix: "+", labelKey: "stats.yearsOfExperience" },
  { num: 15, suffix: "+", labelKey: "stats.happyClients" },
  { num: 9, suffix: "", labelKey: "stats.designCategories" },
];

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Verified career impact"
      className="relative z-10 w-full min-h-[160px] bg-[#FAF8F5] dark:bg-[#0B0B0C] py-16 md:py-20 px-6 sm:px-8 md:px-24 border-y border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-black/[0.08] dark:divide-white/[0.08]">
          {STATS_DATA.map((stat, i) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.45, ease: "easeOut" }}
              className="flex flex-col items-center justify-center p-5 sm:p-6 text-center"
            >
              <div className="mb-1.5 flex items-baseline font-heading text-4xl font-extrabold tracking-tight text-[#16150F] dark:text-[#F5F5F7] md:text-6xl">
                <Counter to={stat.num} />
                {stat.suffix && (
                  <span className="ml-1 text-2xl md:text-4xl text-[#C2410C] dark:text-[#FF6B00] font-bold">
                    {stat.suffix}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-widest text-[#6B6862] dark:text-[#8A8A8F]">
                {t(stat.labelKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
