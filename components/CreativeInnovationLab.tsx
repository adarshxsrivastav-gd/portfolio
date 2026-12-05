"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clapperboard, Cpu, Sparkles, Workflow } from "lucide-react";

const TECH_PILLARS = [
  {
    num: "01",
    title: "AI Filmmaking & Generative Production",
    tools: "Higgsfield AI · Google Veo & Flow · Firefly",
    description:
      "End-to-end commercial films scripted, art-directed, generated, and edited across 9 brand campaigns — turning complex briefs like Better Nutrition's biofortified atta film around in 2 days.",
    href: "/ai-ad-films",
    linkLabel: "Watch 9 AI Films",
    icon: <Clapperboard className="h-5 w-5" />,
  },
  {
    num: "02",
    title: "Creative Workflow Automation",
    tools: "Photoshop · Illustrator · Premiere · After Effects · InDesign · CorelDRAW · Canva",
    description:
      "Building repeatable template architectures, batch export actions, and modular brand toolkits across Adobe CC, CorelDRAW, and Canva to cut repetitive production drag and guard visual quality at scale.",
    href: "#skills",
    linkLabel: "Explore Tool Stack",
    icon: <Workflow className="h-5 w-5" />,
  },
  {
    num: "03",
    title: "AI-Assisted Web Direction",
    tools: "Google Antigravity · Built with AI. Directed by Me.",
    description:
      "Directing architecture, brand positioning, visual rhythm, and experience decisions for adarshsrivastav.in via Google Antigravity — pairing creative leadership with modern intelligent tooling.",
    href: "#my-progress",
    linkLabel: "See My Progress",
    icon: <Cpu className="h-5 w-5" />,
  },
];

interface AutomationDemoAsset {
  id: string;
  title: string;
  tool: string;
  mediaUrl: string;
}

// Keep empty until real workflow recordings/exports are supplied by the user.
const AUTOMATION_DEMOS: AutomationDemoAsset[] = [];

const PIPELINE_STEPS = [
  "Research",
  "Strategy",
  "Concept",
  "Automation",
  "Production",
  "Delivery",
];

export default function CreativeInnovationLab() {
  return (
    <section
      id="innovation-lab"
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
            <Sparkles className="h-3.5 w-3.5" />
            <span>Creative Technology &amp; Automation</span>
          </p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
            Smarter{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              workflows
            </span>
            . Greater{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              possibilities
            </span>
            .
          </h3>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52504A] dark:text-[#A1A1AA]">
            Integrating creative technology, AI systems, and production automation across real marketing workflows — staying strictly grounded in creative direction and visual strategy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {TECH_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#C2410C]/40 dark:hover:border-[#FF6B00]/40"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C2410C]/20 dark:border-[#FF6B00]/25 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 text-[#C2410C] dark:text-[#FF6B00]">
                    {pillar.icon}
                  </div>
                  <span className="font-serif-italic text-2xl text-[#6B6862] dark:text-[#777780]">
                    {pillar.num}
                  </span>
                </div>

                <p className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF6B00] mb-2">
                  {pillar.tools}
                </p>
                <h4 className="text-lg sm:text-xl font-bold text-[#16150F] dark:text-[#F5F5F7] mb-2.5">
                  {pillar.title}
                </h4>
                <p className="text-sm sm:text-base leading-relaxed text-[#52504A] dark:text-[#A1A1AA]">
                  {pillar.description}
                </p>
              </div>

              <Link
                href={pillar.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] dark:text-[#FF6B00] hover:underline"
              >
                <span>{pillar.linkLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Reusable Automation Demonstration Area (renders automatically only when verified assets exist) */}
        {AUTOMATION_DEMOS.length > 0 && (
          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {AUTOMATION_DEMOS.map((demo) => (
              <div
                key={demo.id}
                className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-5"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00]">
                  {demo.tool}
                </p>
                <p className="text-base font-bold mt-1">{demo.title}</p>
              </div>
            ))}
          </div>
        )}

        {/* Transparent AI-Assisted Web Note + Production Pipeline Bar */}
        <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-1">
              End-to-End Campaign Pipeline · Built with AI. Directed by Me.
            </p>
            <p className="text-sm sm:text-base text-[#52504A] dark:text-[#A1A1AA] max-w-2xl">
              Technology accelerates production — strategy, taste, storytelling, and creative accountability remain human-led.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {PIPELINE_STEPS.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-full border border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#202024] px-3.5 py-1.5 text-xs font-semibold text-[#16150F] dark:text-[#F5F5F7]">
                  {step}
                </span>
                {i < PIPELINE_STEPS.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#777780] hidden sm:inline" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
