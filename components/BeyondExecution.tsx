"use client";

import { motion } from "framer-motion";
import {
  Compass,
  GitBranch,
  Layers,
  Megaphone,
  Target,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

const COMPETENCIES = [
  {
    title: "Marketing Strategy & Campaign Planning",
    description:
      "Structuring multi-touchpoint campaigns across digital reels, YouTube, WhatsApp, and outdoor media tailored to regional and mass-market audiences.",
    icon: <Target className="h-5 w-5" />,
    span: "md:col-span-2",
  },
  {
    title: "Designer Team Leadership",
    description:
      "Led and mentored a 3+ member design team at Centurion Defence Academy, establishing structured review cycles, feedback clarity, and reliable deadline ownership.",
    icon: <Users className="h-5 w-5" />,
    span: "md:col-span-1",
  },
  {
    title: "Creative Direction & Brand Communication",
    description:
      "Translating business briefs into cohesive brand systems — from Gyandhara's 4-persona Molly mascot ecosystem to consistent visual identities.",
    icon: <Compass className="h-5 w-5" />,
    span: "md:col-span-1",
  },
  {
    title: "Project Ownership & Production Management",
    description:
      "End-to-end accountability from script and concept to 50+ large-format print deliverables and rapid-turnaround commercial video production.",
    icon: <Layers className="h-5 w-5" />,
    span: "md:col-span-1",
  },
  {
    title: "Cross-Functional Collaboration",
    description:
      "Partnering closely with marketing managers, leadership, and content teams to align creative messaging with campaign and brand goals.",
    icon: <GitBranch className="h-5 w-5" />,
    span: "md:col-span-1",
  },
  {
    title: "AI-Driven Workflow Innovation",
    description:
      "Integrating Google Veo, Flow, Gemini, and Adobe Firefly into production pipelines to deliver commercial-grade campaigns faster.",
    icon: <Workflow className="h-5 w-5" />,
    span: "md:col-span-1",
  },
  {
    title: "Performance-Oriented Communication",
    description:
      "Designing CTR-focused YouTube thumbnails (200+ delivered) and clarity-first social creatives engineered for measurable engagement.",
    icon: <Megaphone className="h-5 w-5" />,
    span: "md:col-span-2",
  },
];

export default function BeyondExecution() {
  return (
    <section
      id="beyond-execution"
      className="relative z-10 bg-[#FAF8F5] dark:bg-[#080808] px-6 sm:px-8 py-24 md:py-32 md:px-24 border-b border-black/[0.08] dark:border-white/[0.10] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 md:mb-16 max-w-3xl"
        >
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-3">
            <Zap className="h-3.5 w-3.5" />
            <span>Leadership &amp; Strategic Expertise</span>
          </p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
            Beyond <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">execution</span>.
          </h3>
          <p className="mt-3 text-lg sm:text-xl font-medium text-[#52504A] dark:text-[#A1A1AA]">
            Connecting Creativity with Business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COMPETENCIES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: Math.min(idx * 0.05, 0.25), duration: 0.45 }}
              className={`rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#C2410C]/40 dark:hover:border-[#FF6B00]/40 ${item.span}`}
            >
              <div>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#C2410C]/20 dark:border-[#FF6B00]/25 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 text-[#C2410C] dark:text-[#FF6B00]">
                  {item.icon}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-[#16150F] dark:text-[#F5F5F7] mb-2">
                  {item.title}
                </h4>
                <p className="text-sm sm:text-base leading-relaxed text-[#52504A] dark:text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

