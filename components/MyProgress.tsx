"use client";

import { motion } from "framer-motion";
import { Compass } from "lucide-react";

const PROGRESS_STAGES = [
  {
    step: "01",
    title: "Creative Foundations",
    period: "2023 – 2024",
    summary:
      "Grounded in visual communication fundamentals — typography, layout hierarchy, colour systems, commercial production mechanics, and brand discipline.",
    milestones: [
      "Visual hierarchy & brand consistency",
      "Typography & composition",
      "Print & packaging readiness",
    ],
  },
  {
    step: "02",
    title: "Creative Expansion",
    period: "2024 – 2025",
    summary:
      "Expanded across commercial video editing, 2D motion graphics, high-CTR thumbnail engineering (200+ delivered), and high-volume campaign deliverables.",
    milestones: [
      "Commercial video editing & motion",
      "200+ performance YouTube thumbnails",
      "150+ multi-platform brand posts",
    ],
  },
  {
    step: "03",
    title: "Strategic Ownership",
    period: "2025 – Present",
    summary:
      "Stepped into mentoring and leading creative teams, introducing structured review systems, and connecting creative direction directly to business and marketing goals.",
    milestones: [
      "Team mentorship (3+ designers)",
      "Cross-functional brief ownership",
      "End-to-end brand systems (Molly)",
    ],
  },
  {
    step: "04",
    title: "Intelligent Creative Production",
    period: "2025 – Present",
    summary:
      "Integrated AI filmmaking, creative workflow automation across Adobe & Corel suites, and AI-assisted web direction (Google Antigravity) to deliver commercial films faster.",
    milestones: [
      "9 commercial AI ad films produced",
      "Adobe CC & Canva workflow scripting",
      "AI-assisted site direction",
    ],
  },
  {
    step: "05",
    title: "What’s Next",
    period: "Forward Trajectory",
    summary:
      "Ready to take broader ownership as Assistant Manager or Manager — leading creative strategy, multidisciplinary teams, and modern brand innovation inside MNCs, corporate brands, or top agencies.",
    milestones: [
      "Creative & Marketing Management",
      "Brand & Campaign Strategy",
      "High-impact creative innovation",
    ],
  },
];

export default function MyProgress() {
  return (
    <section
      id="my-progress"
      className="relative z-10 bg-[#F2F0E9] dark:bg-[#0D0D10] px-6 sm:px-8 py-24 md:py-32 md:px-24 border-b border-black/[0.08] dark:border-white/[0.10] text-[#16150F] dark:text-[#F5F5F7] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-14 md:mb-16 max-w-3xl"
        >
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-3">
            <Compass className="h-3.5 w-3.5" />
            <span>My Progress · Career Evolution</span>
          </p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
            Always{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              evolving
            </span>
            . Never standing{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              still
            </span>
            .
          </h3>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52504A] dark:text-[#A1A1AA]">
            A transparent progression from foundational craft and high-volume execution to strategic ownership, creative leadership, and intelligent AI workflows.
          </p>
        </motion.div>

        {/* 5 Evolution Rows with Architectural Hairlines */}
        <div className="divide-y divide-black/[0.09] dark:divide-white/[0.10] border-y border-black/[0.09] dark:border-white/[0.10]">
          {PROGRESS_STAGES.map((stage, idx) => {
            const isFuture = stage.step === "05";
            return (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.05, duration: 0.45 }}
                className={`py-7 sm:py-9 px-4 sm:px-6 rounded-xl transition-colors ${
                  isFuture
                    ? "bg-white/75 dark:bg-white/[0.03]"
                    : "hover:bg-white/55 dark:hover:bg-white/[0.02]"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                  <div className="lg:col-span-4 flex items-start gap-4">
                    <span
                      className={`font-serif-italic text-3xl sm:text-4xl leading-none ${
                        isFuture
                          ? "text-[#C2410C] dark:text-[#FF6B00]"
                          : "text-[#C2410C]/85 dark:text-[#FF6B00]/85"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-widest text-[#6B6862] dark:text-[#8A8A8F]">
                        {stage.period}
                      </span>
                      <h4 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
                        {stage.title}
                      </h4>
                    </div>
                  </div>

                  <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-[#52504A] dark:text-[#A1A1AA]">
                    {stage.summary}
                  </p>

                  <ul className="lg:col-span-3 flex flex-wrap lg:flex-col gap-2">
                    {stage.milestones.map((m) => (
                      <li
                        key={m}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#16150F] dark:text-[#D4D4D8]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C2410C] dark:bg-[#FF6B00] flex-shrink-0" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

