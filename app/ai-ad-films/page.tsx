"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { VideoShowcase, VideoCardItem } from "@/components/VideoShowcase";

const AI_AD_FILMS: VideoCardItem[] = [
  {
    id: "monsoon-dhamaka",
    title: "Monsoon Dhamaka",
    description:
      "A 2–3 month countdown campaign for an FMCG brand, hosted by an AI mascot. Drove strong growth.",
    videoUrl: "https://drive.google.com/file/d/15bNNkRVvkZ3UjsGPu3ZWUdU6a7jbFwOx/view",
  },
  {
    id: "apollo",
    title: "Apollo",
    description:
      "AI-generated family story ad for Apollo Hospitals, made for vertical social video.",
    videoUrl: "https://drive.google.com/file/d/14tItHToVRoiWGw5kb7H5hLmlpr6J-RyM/view",
  },
  {
    id: "better-nutrition",
    title: "Better Nutrition",
    description:
      "AI ad film for a biofortified atta brand, made in 2 days. The client loved it.",
    videoUrl: "https://drive.google.com/file/d/1-GuirnsNSwpgiIPOxGMWVgW-yDHkQNSL/view",
  },
  {
    id: "molly-the-brand-mascot",
    title: "Molly, the Brand Mascot",
    description: "An AI mascot character created for an FMCG brand.",
    videoUrl: "https://drive.google.com/file/d/1liMa65pGEhUp9ErJwsF_G5R09YygBZAb/view",
  },
  {
    id: "ai-instant-advertising",
    title: "AI Instant Advertising",
    description:
      "AI-made Hindi brand film for a cattle feed brand about delivering trust on time.",
    videoUrl: "https://drive.google.com/file/d/1lgJNpNmJaS5r-4IfWLNFrJ8LbR1VNcP9/view",
  },
  {
    id: "ai-ads",
    title: "AI Ads",
    description:
      "AI-generated Hindi story ad following a dairy farmer's journey, for a cattle feed brand.",
    videoUrl: "https://drive.google.com/file/d/1iYTPhMrfhdSJktOF5JoB2WuHCU-p7VEA/view",
  },
  {
    id: "ai-dealer-greeting-ad",
    title: "AI Dealer Greeting Ad",
    description:
      "AI-generated personalised anniversary greeting from a brand to its dealer partner.",
    videoUrl: "https://drive.google.com/file/d/1jDsUowlVrQUfOn57hDPAKtnPq1qDqcgO/view",
  },
  {
    id: "ugc-video",
    title: "UGC Video",
    description: "UGC-style creator ad for a cattle feed brand, set in a dairy shed.",
    videoUrl: "https://drive.google.com/file/d/1Bm1XjySnVyOauxVgkRdcLGB5DPhPrjlf/view",
  },
  {
    id: "jewellery-ugc",
    title: "Jewellery UGC",
    description:
      "AI UGC-style festive Dhanteras promo for a local jewellery store.",
    videoUrl: "https://drive.google.com/file/d/1IXd5t0ct_iJ8eXU_yopHaUxd0LqrYpy0/view",
  },
];

export default function AiAdFilmsPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-[#FAF8F5] transition-colors duration-300 dark:bg-[#0B0B0C] px-6 sm:px-8 pt-24 pb-16 md:py-24 text-[#16150F] dark:text-[#F2F0ED]">
      <div className="mx-auto max-w-5xl">
        {/* Navigation: Back to work */}
        <div className="mb-8 md:mb-12">
          <Link
            href="/#selected-work"
            className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-[#6B6862] dark:text-[#8A8A8F] transition-colors hover:text-[#C2410C] dark:hover:text-[#FF7A18] group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>{t("molly.backToWork")}</span>
          </Link>
        </div>

        {/* Header Title & Short Intro */}
        <header className="mb-10 md:mb-12 max-w-[700px]">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#16150F] dark:text-[#F2F0ED] mb-3 md:mb-4">
            AI Films &amp; Ads
          </h1>
          <p className="text-base sm:text-lg text-[#6B6862] dark:text-[#8A8A8F] font-medium">
            9 ad films and campaigns made with AI, from script to final cut. Click any film to watch full size.
          </p>
        </header>

        {/* Video Grid Section with Molly Editorial Divider */}
        <section className="border-t border-[#C2410C]/40 dark:border-[#FF7A18]/40 pt-8 md:pt-10">
          <VideoShowcase items={AI_AD_FILMS} />
        </section>

        {/* Footer Navigation & Drive / Contact CTAs */}
        <div className="mt-16 md:mt-24 pt-8 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-[#6B6862] dark:text-[#8A8A8F] transition-colors hover:text-[#C2410C] dark:hover:text-[#FF7A18] group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>{t("molly.backToHome")}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://drive.google.com/drive/folders/1RlmikYd4f3L0HSNtuRwkAgxnhFmxCb3u"
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-black/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#141416] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-[#16150F] dark:text-[#F2F0ED] px-5 py-2.5 text-[15px] font-semibold transition-colors duration-200 ease-out"
            >
              <span>View all on Google Drive</span>
              <ExternalLink className="w-4 h-4 text-[#C2410C] dark:text-[#FF7A18]" />
            </a>

            <Link
              href="/#contact"
              className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#C2410C] hover:bg-[#9A3412] dark:bg-[#FF7A18] dark:hover:bg-[#FF9147] text-white dark:text-[#0B0B0C] px-5 py-2.5 text-[15px] font-bold transition-colors duration-200 ease-out shadow-xs select-none"
            >
              <span>Want an ad film like this?</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-[3px]" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
