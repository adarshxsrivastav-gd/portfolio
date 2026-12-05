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

const STATS_DATA: {
  num: number;
  suffix: string;
  labelKey: TranslationKey;
  note: string;
}[] = [
  {
    num: 2.5,
    suffix: "+",
    labelKey: "stats.yearsOfExperience",
    note: "Education, healthcare & FMCG brand execution",
  },
  {
    num: 350,
    suffix: "+",
    labelKey: "stats.projectsCompleted",
    note: "Social campaigns, outdoor print, brand identity & films",
  },
  {
    num: 15,
    suffix: "+",
    labelKey: "stats.happyClients",
    note: "Corporate, healthcare, dairy & regional consumer brands",
  },
  {
    num: 9,
    suffix: "",
    labelKey: "stats.designCategories",
    note: "End-to-end commercial films scripted, directed & edited with AI",
  },
];

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Verified career impact"
      className="relative z-10 w-full bg-[#FAF8F5] dark:bg-[#080808] py-16 md:py-24 px-6 sm:px-8 md:px-24 border-y border-black/[0.08] dark:border-white/[0.10] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STATS_DATA.map((stat, i) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.45, ease: "easeOut" }}
              className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#C2410C]/35 dark:hover:border-[#FF6B00]/35"
            >
              <div>
                <div className="flex items-baseline font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
                  <Counter to={stat.num} />
                  <span className="ml-1 text-2xl sm:text-3xl text-[#C2410C] dark:text-[#FF6B00] font-bold">
                    {stat.suffix}
                  </span>
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-widest text-[#16150F] dark:text-[#F5F5F7]">
                  {t(stat.labelKey)}
                </p>
              </div>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#52504A] dark:text-[#A1A1AA]">
                {stat.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
