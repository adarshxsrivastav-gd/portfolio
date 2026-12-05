"use client";

import { motion } from "framer-motion";

const MILESTONES = [
  { step: "01", title: "Creative Foundations", cue: "Visual craft & brand clarity" },
  { step: "02", title: "Creative Expansion", cue: "Motion, film & campaign scale" },
  { step: "03", title: "Strategic Ownership", cue: "Team leadership & brand systems" },
  { step: "04", title: "Intelligent Production", cue: "AI films & workflow automation" },
  { step: "05", title: "What’s Next", cue: "Creative & marketing leadership" },
];

export default function MyProgress() {
  return (
    <section
      id="my-progress"
      className="relative z-10 bg-[#FAF8F5] dark:bg-[#080808] px-6 sm:px-8 py-20 md:py-24 md:px-24 border-b border-black/[0.08] dark:border-white/[0.08] text-[#16150F] dark:text-[#F5F5F7] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
              My Progress
            </p>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
              Always{" "}
              <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
                evolving
              </span>
              .
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[#52504A] dark:text-[#A1A1AA] max-w-md">
            From foundational design execution to creative leadership and AI-enabled brand production.
          </p>
        </motion.div>

        {/* Compact 5-Stage Visual Progression Rail */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {MILESTONES.map((item, idx) => {
            const isNext = item.step === "05";
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                className={`relative rounded-2xl border p-5 sm:p-6 transition-colors ${
                  isNext
                    ? "border-[#C2410C]/40 dark:border-[#FF6B00]/45 bg-[#C2410C]/[0.04] dark:bg-[#FF6B00]/[0.06]"
                    : "border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] hover:border-[#C2410C]/35 dark:hover:border-[#FF6B00]/35"
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-serif-italic text-2xl sm:text-3xl leading-none text-[#C2410C] dark:text-[#FF6B00]">
                    {item.step}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isNext
                        ? "bg-[#C2410C] dark:bg-[#FF6B00]"
                        : "bg-black/15 dark:bg-white/20"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <h4 className="text-base sm:text-lg font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-[#52504A] dark:text-[#A1A1AA]">
                  {item.cue}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
