"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const PERSONAS = [
  {
    id: "doctor-molly",
    name: "Doctor Molly",
    descKey: "molly.persona.doctor.desc" as const,
    imageLabel: "Doctor Molly — Persona Image",
    imagePath: "/images/work/molly-mascot/doctor-molly.webp",
    alt: "Doctor Molly mascot persona",
  },
  {
    id: "mata-molly",
    name: "Mata Molly",
    descKey: "molly.persona.mata.desc" as const,
    imageLabel: "Mata Molly — Persona Image",
    imagePath: "/images/work/molly-mascot/mata-molly.webp",
    alt: "Mata Molly mascot persona",
  },
  {
    id: "didi-molly",
    name: "Didi Molly",
    descKey: "molly.persona.didi.desc" as const,
    imageLabel: "Didi Molly — Persona Image",
    imagePath: "/images/work/molly-mascot/didi-molly.webp",
    alt: "Didi Molly mascot persona",
  },
  {
    id: "modern-molly",
    name: "Modern Molly",
    descKey: "molly.persona.modern.desc" as const,
    imageLabel: "Modern Molly — Persona Image",
    imagePath: "/images/work/molly-mascot/modern-molly.webp",
    alt: "Modern Molly mascot persona",
  },
];

export default function MollyMascotCaseStudy() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-[#FAF8F5] transition-colors duration-300 dark:bg-[#080808] px-6 sm:px-8 pt-[calc(6rem+env(safe-area-inset-top))] pb-16 md:pt-28 md:pb-24 text-[#16150F] dark:text-[#F5F5F7]">
      <div className="mx-auto max-w-[700px]">
        {/* Navigation: Back to work */}
        <div className="mb-8 md:mb-12">
          <Link
            href="/#selected-work"
            className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-[#52504A] dark:text-[#A1A1AA] transition-colors hover:text-[#C2410C] dark:hover:text-[#FF6B00] group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>{t("molly.backToWork")}</span>
          </Link>
        </div>

        {/* Header Title & Subtitle */}
        <header className="mb-8 md:mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
            Brand Strategy &amp; Character Ecosystem
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7] mb-3 md:mb-4">
            {t("molly.title")}
          </h1>
          <p className="text-base sm:text-lg text-[#52504A] dark:text-[#A1A1AA] font-medium">
            {t("molly.subtitle")}
          </p>
        </header>

        {/* Hero Image Container */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center justify-center rounded-[16px] border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-4 sm:p-6 md:p-8 lg:p-10">
            <Image
              src="/images/work/molly-mascot/molly-character-sheet.webp"
              alt="Molly mascot character system sheet for Gyandhara"
              width={1024}
              height={576}
              priority
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        {/* Strategic Case Study Snapshot */}
        <section className="mb-12 rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00]">
              My Individual Role
            </p>
            <p className="mt-1 text-[#16150F] dark:text-[#F5F5F7] font-medium">
              Concept Strategy, Character Design, In-House AI Production &amp; Video Hosting Rollout
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00]">
              Target Audience
            </p>
            <p className="mt-1 text-[#16150F] dark:text-[#F5F5F7] font-medium">
              Non-metro, Hindi-first dairy farmers across diverse trust profiles
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00]">
              Campaign Objectives
            </p>
            <p className="mt-1 text-[#52504A] dark:text-[#A1A1AA]">
              Establish an owned, authoritative yet warm mascot face for Gyandhara in-house without agency delays.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00]">
              Final Deliverables
            </p>
            <p className="mt-1 text-[#52504A] dark:text-[#A1A1AA]">
              4-persona character system, character sheet, AI video speaking host series &amp; social assets.
            </p>
          </div>
        </section>

        {/* Editorial Body Content */}
        <article className="text-[16px] md:text-[17px] lg:text-[19px] leading-[1.7] space-y-12 md:space-y-16">
          {/* Business Challenge */}
          <section className="space-y-4">
            <div className="border-t border-[#C2410C]/40 dark:border-[#FF6B00]/40 pt-6 md:pt-8 mb-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
                Business Challenge — {t("molly.section.problem")}
              </h2>
            </div>
            <p className="text-[#16150F] dark:text-[#F5F5F7]">{t("molly.body.problem1")}</p>
            <p className="text-[#16150F] dark:text-[#F5F5F7]">{t("molly.body.problem2")}</p>
          </section>

          {/* Execution Process & Research */}
          <section className="space-y-4">
            <div className="border-t border-[#C2410C]/40 dark:border-[#FF6B00]/40 pt-6 md:pt-8 mb-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
                Research &amp; Execution Process
              </h2>
            </div>
            <p className="text-[#16150F] dark:text-[#F5F5F7]">{t("molly.body.brief1")}</p>
          </section>

          {/* Creative Strategy */}
          <section className="space-y-6">
            <div className="border-t border-[#C2410C]/40 dark:border-[#FF6B00]/40 pt-6 md:pt-8 mb-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
                Creative Strategy — {t("molly.section.decision")}
              </h2>
            </div>
            <p className="text-[#16150F] dark:text-[#F5F5F7]">{t("molly.body.decision1")}</p>
            <p className="text-[#16150F] dark:text-[#F5F5F7]">{t("molly.body.decision2")}</p>

            {/* 4-Persona Architecture Breakdown (rendered cleanly without missing image 400s) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-8 md:my-10">
              {PERSONAS.map((persona, idx) => (
                <div
                  key={persona.id}
                  className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 space-y-2 transition-colors hover:border-[#C2410C]/40 dark:hover:border-[#FF6B00]/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif-italic text-2xl text-[#C2410C] dark:text-[#FF6B00]">
                      0{idx + 1}
                    </span>
                    <span className="rounded-full border border-[#C2410C]/20 dark:border-[#FF6B00]/25 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF6B00]">
                      Persona {idx + 1} of 4
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#16150F] dark:text-[#F5F5F7]">
                    {persona.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#52504A] dark:text-[#A1A1AA]">
                    {t(persona.descKey).replace(/^—\s*/, "")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Verified Impact & Key Learnings */}
          <section className="space-y-4">
            <div className="border-t border-[#C2410C]/40 dark:border-[#FF6B00]/40 pt-6 md:pt-8 mb-4">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
                Verified Impact &amp; Key Learnings
              </h2>
            </div>
            <p className="text-[#16150F] dark:text-[#F5F5F7]">{t("molly.body.outcome1")}</p>
            <p className="text-[#16150F] dark:text-[#F5F5F7]">{t("molly.body.outcome2")}</p>
            <p className="text-[#52504A] dark:text-[#A1A1AA]">
              Key learning: Audience segmentation within character design — tailoring tone across clinical expertise, maternal warmth, peer relatability, and progressive farming — multiplied campaign versatility across social video and AI-hosted reels.
            </p>
          </section>
        </article>

        {/* Footer Navigation */}
        <div className="mt-16 md:mt-24 pt-8 border-t border-black/[0.08] dark:border-white/[0.10] flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-[#52504A] dark:text-[#A1A1AA] transition-colors hover:text-[#C2410C] dark:hover:text-[#FF6B00] group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>{t("molly.backToHome")}</span>
          </Link>

          <Link
            href="/ai-ad-films"
            className="inline-flex items-center gap-2 text-sm md:text-base font-semibold text-[#C2410C] dark:text-[#FF6B00] hover:underline"
          >
            <span>See Molly in AI Films &amp; Ads</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
