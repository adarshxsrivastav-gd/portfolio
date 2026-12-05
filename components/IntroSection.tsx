"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

const PILLARS = [
  { num: "01", label: "Strategy", verb: "Think", desc: "Market insight, audience clarity & campaign positioning" },
  { num: "02", label: "Creativity", verb: "Create", desc: "Visual storytelling, brand systems & persuasive design" },
  { num: "03", label: "Technology", verb: "Innovate", desc: "AI filmmaking, workflow automation & rapid production" },
  { num: "04", label: "Leadership", verb: "Lead", desc: "Team mentoring, review systems & cross-functional alignment" },
];

export default function IntroSection() {
  const { t, lang } = useLanguage();

  return (
    <section
      aria-labelledby="intro-heading"
      className="relative z-10 bg-[#F2F0E9] dark:bg-[#F2F0E9] text-[#16150F] px-6 sm:px-8 py-24 md:py-32 md:px-24 border-y border-black/[0.10] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end"
        >
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C2410C]/30 bg-[#C2410C]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              <span>{t("intro.eyebrow")}</span>
            </div>

            {lang === "hi" ? (
              <h2
                id="intro-heading"
                className="font-heading text-[clamp(2rem,4.5vw,3.85rem)] font-bold tracking-tight leading-[1.08] text-[#16150F]"
              >
                A creative <span className="font-serif-italic text-[#C2410C]">mind</span>. A strategic{" "}
                <span className="font-serif-italic text-[#C2410C]">vision</span>. A business{" "}
                <span className="font-serif-italic text-[#C2410C]">approach</span>.
              </h2>
            ) : (
              <h2
                id="intro-heading"
                className="font-heading text-[clamp(2.15rem,4.6vw,4rem)] font-bold tracking-tight leading-[1.06] text-[#16150F]"
              >
                A creative <span className="font-serif-italic text-[#C2410C] font-normal">mind</span>. A strategic{" "}
                <span className="font-serif-italic text-[#C2410C] font-normal">vision</span>. A business{" "}
                <span className="font-serif-italic text-[#C2410C] font-normal">approach</span>.
              </h2>
            )}

            <p className="max-w-3xl text-lg sm:text-xl leading-[1.65] text-[#42403B] font-normal">
              {t("intro.body")}
            </p>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-black/[0.10] lg:pl-8 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C]">
              Core Positioning
            </p>
            <p className="text-base sm:text-lg font-bold text-[#16150F] leading-snug">
              Multidisciplinary Creative &amp; Marketing Professional
            </p>
            <p className="text-sm text-[#52504A] leading-relaxed">
              Marketing Strategy · Creative Leadership · AI Innovation
            </p>
            <p className="text-xs font-medium text-[#6B6862]">
              Lucknow, India · Open to Relocation for Manager &amp; Assistant Manager Roles
            </p>
          </div>
        </motion.div>

        {/* Four Strategic Pillars */}
        <div className="mt-14 pt-10 border-t border-black/[0.10] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.45 }}
              className="rounded-2xl border border-black/[0.08] bg-white/75 p-5 sm:p-6 transition-colors hover:border-[#C2410C]/40"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold tracking-widest text-[#C2410C]">
                  {pillar.num} · {pillar.label.toUpperCase()}
                </span>
                <span className="font-serif-italic text-lg text-[#16150F]">
                  {pillar.verb}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#52504A]">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
