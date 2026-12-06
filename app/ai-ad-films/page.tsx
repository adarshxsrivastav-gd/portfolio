"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { VideoShowcase } from "@/components/VideoShowcase";
import { CinematicVideoCarousel } from "@/components/CinematicVideoCarousel";
import { AI_AD_FILMS } from "@/lib/videoCatalog";

export default function AiAdFilmsPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-[#FAF8F5] transition-colors duration-300 dark:bg-[#080808] px-6 sm:px-8 pt-[calc(6rem+env(safe-area-inset-top))] pb-16 md:pt-28 md:pb-24 text-[#16150F] dark:text-[#F5F5F7]">
      <div className="mx-auto max-w-6xl">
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

        {/* Header Title & Short Intro */}
        <header className="mb-10 md:mb-12 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
            AI Filmmaking · Concept to Final Cut
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7] mb-3 md:mb-4">
            AI Films &amp;{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              Ads
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#52504A] dark:text-[#A1A1AA] font-medium">
            9 ad films and campaigns made with AI, from script to final cut. Browse the live cinema reel or click any film below to watch in Cinema Mode.
          </p>
        </header>

        {/* Continuous Right-to-Left Cinema Carousel */}
        <section className="border-t border-[#C2410C]/40 dark:border-[#FF6B00]/40 pt-8 md:pt-10 mb-16">
          <CinematicVideoCarousel
            items={AI_AD_FILMS}
            sectionLabel="AI Films and Ads Reel"
          />
        </section>

        {/* Complete 9-Film Index Grid */}
        <section className="border-t border-black/[0.08] dark:border-white/[0.10] pt-10 md:pt-12">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-1">
              Full Film Catalogue
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
              All 9 AI Commercials
            </h2>
          </div>
          <VideoShowcase items={AI_AD_FILMS} />
        </section>

        {/* Footer Navigation & Drive / Contact CTAs */}
        <div className="mt-16 md:mt-24 pt-8 border-t border-black/[0.08] dark:border-white/[0.10] flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-[#52504A] dark:text-[#A1A1AA] transition-colors hover:text-[#C2410C] dark:hover:text-[#FF6B00] group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>{t("molly.backToHome")}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://drive.google.com/drive/folders/1RlmikYd4f3L0HSNtuRwkAgxnhFmxCb3u"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-black/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#101010] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-[#16150F] dark:text-[#F5F5F7] px-5 py-2.5 text-[15px] font-semibold transition-colors duration-200 ease-out"
            >
              <span>View all on Google Drive</span>
              <ExternalLink className="w-4 h-4 text-[#C2410C] dark:text-[#FF6B00]" />
            </a>

            <Link
              href="/#contact"
              className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] dark:bg-[#FF6B00] dark:hover:bg-[#FF914D] text-white dark:text-[#080808] px-5 py-2.5 text-[15px] font-bold transition-colors duration-200 ease-out shadow-xs select-none"
            >
              <span>Let’s Connect</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-[3px]" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
