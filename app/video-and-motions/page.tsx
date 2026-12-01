"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { VideoShowcase, VideoCardItem } from "@/components/VideoShowcase";

const EDITED_FILMS_AND_MOTION: VideoCardItem[] = [
  {
    id: "nda-air-3-success-story",
    title: "NDA AIR 3 Success Story",
    description:
      "NDA AIR 3 student success-story reel for Centurion Defence Academy.",
    videoUrl: "https://drive.google.com/file/d/17caxKIo9c3bbc515SkeEwcY4Npt6482u/view",
  },
  {
    id: "should-everyone-prepare-for-nda",
    title: "Should Everyone Prepare for NDA?",
    description:
      "Mentor-led explainer on who should prepare for NDA, for a defence academy.",
    videoUrl: "https://drive.google.com/file/d/1kq-RYwZnmex964HLIG09-BqJMX3R26iQ/view",
  },
  {
    id: "ferrari-sf-25-reel",
    title: "Ferrari SF-25 Reel",
    description:
      "Cinematic macro reel of a Ferrari SF-25 F1 scale model, with motion text.",
    videoUrl: "https://drive.google.com/file/d/1yCOCvOgBz1P9-4qmkF_SnlHwDZVLCpyK/view",
  },
  {
    id: "international-client-ad",
    title: "International Client Ad",
    description:
      "Product promo for an international client's Ferrari F1 diecast scale model.",
    videoUrl: "https://drive.google.com/file/d/1oWuAwGhQ2AjpTy7cxNDCgrO6gSLzXf_V/view",
  },
  {
    id: "film-marketing",
    title: "Film Marketing",
    description:
      "Hindi explainer reel on how big Bollywood films get marketed.",
    videoUrl: "https://drive.google.com/file/d/1ELdjoGX2dumQAcMo_TvZKMs974Pz_TAo/view",
  },
  {
    id: "podcast-trailer",
    title: "Podcast Trailer",
    description:
      "Podcast trailer built around a business leader's journey.",
    videoUrl: "https://drive.google.com/file/d/1tXYWFYKJcG5Wvv6Y_8FD_hqIGbDyu_kr/view",
  },
  {
    id: "personal-branding",
    title: "Personal Branding",
    description:
      "Day-in-the-life personal branding reel for a digital marketing manager.",
    videoUrl: "https://drive.google.com/file/d/14PbLh9a01uCrY6iTRuVU9y_VxhKYbSWw/view",
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    description: "2D character animation with playful motion.",
    videoUrl: "https://drive.google.com/file/d/1KdbLfxD_Iw4nISjh_FsjKEnnIpWKyR0F/view",
  },
  {
    id: "vaama-clinic-patient-film",
    title: "Vaama Clinic Patient Film",
    description: "Patient testimonial film for a skin and hair clinic.",
    videoUrl: "https://drive.google.com/file/d/1UjeQZtBAH-fca1HGWdiZp-N9Ma76UGKc/view",
  },
  // Existing videos kept from previous version (excluding 99 Decor)
  {
    id: "independence-day-gyandhara",
    title: "Independence Day Reel",
    description: "Festive campaign reel created for Gyandhara.",
    videoUrl: "[video link]",
  },
  {
    id: "raksha-bandhan-gyandhara",
    title: "Raksha Bandhan Reel",
    description: "Festive campaign reel created for Gyandhara.",
    videoUrl: "[video link]",
  },
];

export default function VideoAndMotionsPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-[#FAF8F5] transition-colors duration-300 dark:bg-[#0B0B0C] px-6 sm:px-8 pt-24 pb-16 md:py-24 text-[#16150F] dark:text-[#F2F0ED]">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/#selected-work"
            className="mb-8 md:mb-12 inline-flex items-center gap-2 text-sm md:text-base font-medium text-[#6B6862] dark:text-[#8A8A8F] transition-colors hover:text-[#C2410C] dark:hover:text-[#FF7A18] group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>{t("category.back")}</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-12 max-w-[700px]"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#16150F] dark:text-[#F2F0ED] mb-3 md:mb-4">
            Edited Films &amp; Motion
          </h1>
          <p className="text-base sm:text-lg text-[#6B6862] dark:text-[#8A8A8F] font-medium">
            Brand films, reels, trailers and motion work, shot and edited by hand. Click any video to watch full size.
          </p>
        </motion.div>

        <section className="border-t border-[#C2410C]/40 dark:border-[#FF7A18]/40 pt-8 md:pt-10">
          <VideoShowcase items={EDITED_FILMS_AND_MOTION} />
        </section>

        {/* Bottom CTA & Google Drive Folder Button */}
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
              href="https://drive.google.com/drive/folders/1emBWDymmsrU5bmC8jC5XEvbDY9gcZ7jD"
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
