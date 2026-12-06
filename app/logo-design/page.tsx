"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ImageGallery } from "@/components/ImageGallery";
import { useLanguage } from "@/components/LanguageProvider";

const LOGO_DESIGNS = [
  {
    src: "/images/media__1773563365931.png",
    alt: "Yoga Studio Logo Design",
    title: "Yoga Studio Brand Identity",
  },
  {
    src: "/images/media__1773563365952.png",
    alt: "Savvy Style Fashion Logo",
    title: "Savvy Style Boutique",
  },
  {
    src: "/images/media__1773563366006.png",
    alt: "Sunset Gym Fitness Logo",
    title: "Sunset Gym Crest",
  },
  {
    src: "/images/media__1773563366019.png",
    alt: "Sarthak Foundation Emblem",
    title: "Sarthak Foundation Emblem",
  },
];

export default function LogoDesignPage() {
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
            {t("expertise.logoDesign.title")}
          </h1>
          <p className="max-w-3xl text-lg text-[#6B6862] dark:text-[#8A8A8F] md:text-xl mb-12">
            {t("category.logoDesign.desc")}
          </p>
        </motion.div>

        <ImageGallery images={LOGO_DESIGNS} aspectRatio="aspect-square" objectFit="object-contain" />
      </div>
    </main>
  );
}
