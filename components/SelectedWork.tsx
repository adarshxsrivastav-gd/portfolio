"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink, Film, Sparkles } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { CinematicVideoCarousel } from "./CinematicVideoCarousel";
import { AI_AD_FILMS } from "@/lib/videoCatalog";
import { useLanguage } from "./LanguageProvider";

type FilterChapter =
  | "All"
  | "Mascot & Branding"
  | "AI Films & Ads"
  | "Edited Motion";

const CHAPTER_FILTERS: FilterChapter[] = [
  "All",
  "Mascot & Branding",
  "AI Films & Ads",
  "Edited Motion",
];

export default function SelectedWork() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterChapter>("All");

  const showMolly =
    activeFilter === "All" || activeFilter === "Mascot & Branding";
  const showAiFilms =
    activeFilter === "All" || activeFilter === "AI Films & Ads";
  const showEditedMotion =
    activeFilter === "All" || activeFilter === "Edited Motion";

  return (
    <section
      id="selected-work"
      className="relative z-10 bg-[#FAF8F5] dark:bg-[#080808] px-6 sm:px-8 py-24 md:py-32 md:px-24 border-b border-black/[0.08] dark:border-white/[0.10] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header + Chapter Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
              Curated Portfolio Chapters · 01 — 04
            </p>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-[#16150F] dark:text-[#F5F5F7]">
              Selected{" "}
              <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
                work
              </span>
              .
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Filter selected work chapters"
            className="flex flex-wrap gap-2"
          >
            {CHAPTER_FILTERS.map((chapter) => {
              const active = activeFilter === chapter;
              return (
                <button
                  key={chapter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(chapter)}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                    active
                      ? "bg-[#C2410C] dark:bg-[#FF6B00] text-white dark:text-[#080808]"
                      : "border border-black/[0.10] dark:border-white/[0.10] bg-white dark:bg-[#101010] text-[#52504A] dark:text-[#A1A1AA] hover:text-[#16150F] dark:hover:text-[#F5F5F7]"
                  }`}
                >
                  {chapter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-16 md:space-y-20">
          {/* 01. MOLLY SHOWCASE — Flagship Brand Character Case Study */}
          {showMolly && (
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00]">
                  01 · Flagship Case Study
                </p>
                <span className="text-xs font-medium text-[#52504A] dark:text-[#A1A1AA]">
                  Building a brand with{" "}
                  <span className="font-serif-italic text-sm text-[#16150F] dark:text-[#F5F5F7]">
                    character
                  </span>
                  .
                </span>
              </div>

              <Link href="/work/molly-mascot" className="group block select-none">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="flex flex-col lg:flex-row items-stretch overflow-hidden rounded-[20px] border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] transition-all duration-300 hover:border-[#C2410C]/45 dark:hover:border-[#FF6B00]/45"
                >
                  <div className="w-full lg:w-3/5 p-4 sm:p-6 pb-0 lg:pb-6 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                      <ImagePlaceholder
                        src="/images/work/molly-mascot/molly-character-sheet.webp"
                        alt="Molly mascot character system for Gyandhara"
                        label="Molly Showcase — Character System"
                        aspectRatio="aspect-[16/9]"
                        className="w-full h-full"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 lg:w-2/5 flex-grow bg-white dark:bg-[#101010]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="w-fit rounded-full border border-[#C2410C]/20 dark:border-[#FF6B00]/25 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF6B00]">
                          {t("work.molly.badge")}
                        </span>
                      </div>
                      <h4 className="text-2xl sm:text-3xl font-bold text-[#16150F] dark:text-[#F5F5F7] tracking-tight mb-3 group-hover:text-[#C2410C] dark:group-hover:text-[#FF6B00] transition-colors">
                        {t("work.molly.title")}
                      </h4>
                      <p className="text-base text-[#52504A] dark:text-[#A1A1AA] leading-relaxed">
                        {t("work.molly.description")}
                      </p>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#777780]">
                        Brand Strategy · 4-Persona Character System · Campaign Rollout
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-2 text-sm md:text-base font-semibold text-[#C2410C] dark:text-[#FF6B00]">
                      <span>{t("work.molly.cta")}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </div>
          )}

          {/* 02. AI FILMS & ADS — Continuous Right-to-Left (←) Cinematic Carousel */}
          {showAiFilms && (
            <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.10]">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>02 · Cinematic AI Production</span>
                  </p>
                  <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
                    {t("work.aiFilms.title")}
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#52504A] dark:text-[#A1A1AA]">
                    {t("work.aiFilms.description")} Concept, script, AI visual direction, sound and final cut.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/ai-ad-films"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#C2410C] hover:bg-[#9A3412] dark:bg-[#FF6B00] dark:hover:bg-[#FF914D] text-white dark:text-[#080808] px-5 py-2 text-xs sm:text-sm font-bold transition-colors"
                  >
                    <span>Explore All 9 AI Films</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href="https://drive.google.com/drive/folders/1RlmikYd4f3L0HSNtuRwkAgxnhFmxCb3u"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-black/[0.10] dark:border-white/[0.12] bg-white dark:bg-[#101010] px-4 py-2 text-xs sm:text-sm font-semibold text-[#16150F] dark:text-[#F5F5F7] hover:border-[#C2410C]/40 dark:hover:border-[#FF6B00]/40 transition-colors"
                  >
                    <span>Drive Reel Folder</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#C2410C] dark:text-[#FF6B00]" />
                  </a>
                </div>
              </div>

              <CinematicVideoCarousel
                items={AI_AD_FILMS}
                sectionLabel="AI Films and Ads Continuous Showcase"
              />
            </div>
          )}

          {/* 03. EDITED FILMS & MOTION — Commercial Editing, Reels & Motion Craft */}
          {showEditedMotion && (
            <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.10]">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00]">
                  <Film className="h-3.5 w-3.5" />
                  <span>03 · Handcrafted Editing &amp; Motion</span>
                </p>
                <span className="text-xs font-medium text-[#52504A] dark:text-[#A1A1AA]">
                  Pacing, sound design &amp;{" "}
                  <span className="font-serif-italic text-sm text-[#16150F] dark:text-[#F5F5F7]">
                    storytelling
                  </span>
                </span>
              </div>

              <Link href="/video-and-motions" className="group block select-none">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="flex flex-col lg:flex-row-reverse items-stretch overflow-hidden rounded-[20px] border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] transition-all duration-300 hover:border-[#C2410C]/45 dark:hover:border-[#FF6B00]/45"
                >
                  <div className="w-full lg:w-1/2 p-4 sm:p-6 pb-0 lg:pb-6 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                      <ImagePlaceholder
                        src="https://drive.google.com/thumbnail?id=1yCOCvOgBz1P9-4qmkF_SnlHwDZVLCpyK&sz=w1000"
                        alt="Edited Films & Motion — Ferrari SF-25 Reel preview"
                        label="Edited Films & Motion"
                        aspectRatio="aspect-[16/9]"
                        className="w-full h-full"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 lg:w-1/2 flex-grow bg-white dark:bg-[#101010]">
                    <div>
                      <span className="inline-block w-fit rounded-full border border-[#C2410C]/20 dark:border-[#FF6B00]/25 bg-[#C2410C]/10 dark:bg-[#FF6B00]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF6B00] mb-3">
                        {t("work.editedFilms.badge")} · 9+ Films
                      </span>
                      <h4 className="text-2xl sm:text-3xl font-bold text-[#16150F] dark:text-[#F5F5F7] tracking-tight mb-3 group-hover:text-[#C2410C] dark:group-hover:text-[#FF6B00] transition-colors">
                        {t("work.editedFilms.title")}
                      </h4>
                      <p className="text-base text-[#52504A] dark:text-[#A1A1AA] leading-relaxed">
                        {t("work.editedFilms.description")} Includes international commercial reels, executive podcast trailers, patient stories, and 2D motion systems.
                      </p>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#777780]">
                        Premiere Pro · After Effects · Kinetic Typography · Commercial Cut
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-2 text-sm md:text-base font-semibold text-[#C2410C] dark:text-[#FF6B00]">
                      <span>Explore Edited Films &amp; Motion</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
