"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ImageGallery } from "@/components/ImageGallery";
import { useLanguage } from "@/components/LanguageProvider";

const YOUTUBE_THUMBNAILS = [
  {
    src: "/images/yt_custom_new_1.jpg",
    alt: "NDA Girls Intensive Field Training Day Thumbnail",
    title: "NDA Girls Intensive Field Day",
  },
  {
    src: "/images/yt_custom_new_2.jpg",
    alt: "SSB Interview Process Confessions Exposed Thumbnail",
    title: "SSB Interview Secrets Exposed",
  },
  {
    src: "/images/yt_thumb_1.jpg",
    alt: "Stop Wasting Years Major General Blueprint Thumbnail",
    title: "Officer Career Blueprint",
  },
  {
    src: "/images/yt_thumb_2.jpg",
    alt: "Bonding Beyond Classrooms Student Life Vlog Thumbnail",
    title: "Academy Life Cinematic",
  },
  {
    src: "/images/media__1773560314641.jpg",
    alt: "Decoding Tejas Fighter Jet Analysis Thumbnail",
    title: "Tejas Jet Analysis",
  },
  {
    src: "/images/media__1773560314692.jpg",
    alt: "Failure to Success Strategies Thumbnail",
    title: "Success Strategies Story",
  },
  {
    src: "/images/media__1773560314719.jpg",
    alt: "Career Advice Early Start at 18 Thumbnail",
    title: "Career Advice Discussion",
  },
  {
    src: "/images/media__1773560319377.jpg",
    alt: "Major General's Blueprint to Officer Thumbnail",
    title: "Officer Blueprint Guide",
  },
  {
    src: "/images/media__1773560319759.jpg",
    alt: "Bonding Beyond Classrooms Student Life Thumbnail",
    title: "Academy Student Life",
  },
  {
    src: "/images/media__1773561070100.jpg",
    alt: "Saudi-Pak Ties Analysis Thumbnail",
    title: "Saudi-Pak Ties Analysis",
  },
  {
    src: "/images/media__1773561071250.png",
    alt: "MK-1 Tejas Roars Episode 50 Thumbnail",
    title: "MK-1 Tejas Episode",
  },
];

export default function YouTubeThumbnailsPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-transparent">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 pt-[calc(6rem+env(safe-area-inset-top))] pb-16 md:pt-28 md:pb-24 md:px-24">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/#design-expertise"
            className="mb-8 inline-flex items-center gap-2 text-[#6B6862] dark:text-[#8A8A8F] transition-colors hover:text-[#C2410C] dark:hover:text-[#FF7A18] font-medium"
          >
            <ArrowLeft size={20} />
            <span>{t("category.back")}</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight md:text-6xl text-[#16150F] dark:text-[#F2F0ED]">
            {t("expertise.youtubeThumbs.title")}
          </h1>
          <p className="max-w-3xl text-lg text-[#6B6862] dark:text-[#8A8A8F] md:text-xl mb-12">
            {t("category.youtubeThumbs.desc")}
          </p>
        </motion.div>

        <ImageGallery 
          images={YOUTUBE_THUMBNAILS} 
          aspectRatio="aspect-video" 
          objectFit="object-contain" 
        />
      </div>
    </main>
  );
}
