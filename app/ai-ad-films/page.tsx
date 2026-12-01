"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, Volume2, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface AiFilmItem {
  id: string;
  title: string;
  client: string;
  problem: string;
  made: string;
  timeTaken: string;
  result: string;
  aspectRatio: "aspect-[9/16]" | "aspect-[16/9]";
  aspectLabel: "9:16" | "16:9";
  src: string;
}

const AI_FILMS: AiFilmItem[] = [
  {
    id: "monsoon-dhamaka-gyandhara",
    title: "Monsoon Dhamaka – Gyandhara",
    client: "Gyandhara",
    problem:
      "Gyandhara needed a festive countdown campaign to drive participation in its Mega Lucky Draw.",
    made:
      "A countdown reel series made with AI video (Google Flow / Veo), with Molly as the speaking host, scripted, generated and edited end to end by me.",
    timeTaken: "[X days]",
    result: "[participation / reach / coupons number]",
    aspectRatio: "aspect-[9/16]",
    aspectLabel: "9:16",
    // REPLACE WITH REAL FILE
    src: "/videos/monsoon-dhamaka-gyandhara.mp4",
  },
  {
    id: "better-nutrition-atta-ad",
    title: "Better Nutrition – Atta ad film",
    client: "Better Nutrition",
    problem:
      "A Lucknow atta brand needed an emotional 30-40 second ad film without a big production budget.",
    made:
      "A complete AI ad film with a family story (Golu, Pihu, their mother and the farm), from script to final cut.",
    timeTaken: "[X days]",
    result: "[client feedback / views / result]",
    aspectRatio: "aspect-[16/9]",
    aspectLabel: "16:9",
    // REPLACE WITH REAL FILE
    src: "/videos/better-nutrition-atta-ad.mp4",
  },
  {
    id: "independence-day-gyandhara",
    title: "Independence Day reel – Gyandhara",
    client: "Gyandhara",
    problem: "[Problem]",
    made: "[What I made]",
    timeTaken: "[X days]",
    result: "[result]",
    aspectRatio: "aspect-[9/16]",
    aspectLabel: "9:16",
    // REPLACE WITH REAL FILE
    src: "/videos/independence-day-gyandhara.mp4",
  },
  {
    id: "raksha-bandhan-gyandhara",
    title: "Raksha Bandhan reel – Gyandhara",
    client: "Gyandhara",
    problem: "[Problem]",
    made: "[What I made]",
    timeTaken: "[X days]",
    result: "[result]",
    aspectRatio: "aspect-[9/16]",
    aspectLabel: "9:16",
    // REPLACE WITH REAL FILE
    src: "/videos/raksha-bandhan-gyandhara.mp4",
  },
  {
    id: "vaama-clinic-reel",
    title: "Vaama Clinic reel",
    client: "Vaama Clinic",
    problem: "[Problem]",
    made: "[What I made]",
    timeTaken: "[X days]",
    result: "[result]",
    aspectRatio: "aspect-[9/16]",
    aspectLabel: "9:16",
    // REPLACE WITH REAL FILE
    src: "/videos/vaama-clinic-reel.mp4",
  },
];

function FilmSection({
  film,
  onOpenLightbox,
}: {
  film: AiFilmItem;
  onOpenLightbox: (item: AiFilmItem) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);

  // Lazy-load video source only when section nears viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      const frameId = requestAnimationFrame(() => setShouldLoad(true));
      return () => cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  const startMutedPreview = () => {
    setIsPreviewing(true);
    const video = videoRef.current;
    if (video && !hasError) {
      video.muted = true;
      video.play().catch(() => {});
    }
  };

  const stopMutedPreview = () => {
    setIsPreviewing(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const handlePointerClick = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" && !isPreviewing) {
      startMutedPreview();
      return;
    }
    onOpenLightbox(film);
  };

  const isVertical = film.aspectRatio === "aspect-[9/16]";

  return (
    <section className="space-y-6">
      <div className="border-t border-[#C2410C]/40 dark:border-[#FF7A18]/40 pt-6 md:pt-8 mb-4">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#16150F] dark:text-[#F2F0ED]">
          {film.title}
        </h2>
        <p className="mt-1 text-sm sm:text-base font-medium text-[#6B6862] dark:text-[#8A8A8F]">
          Client: {film.client} · {film.aspectLabel}
        </p>
      </div>

      {/* Video Player Card — Same frame styling as Molly hero container */}
      <div className="flex items-center justify-center rounded-[16px] border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] p-4 sm:p-6 md:p-8">
        <div
          ref={containerRef}
          onMouseEnter={startMutedPreview}
          onMouseLeave={stopMutedPreview}
          onClick={handlePointerClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenLightbox(film);
            }
          }}
          tabIndex={0}
          role="button"
          aria-label={`Play ${film.title} full size with sound`}
          className={`group relative cursor-pointer overflow-hidden rounded-[12px] border border-black/[0.08] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#0B0B0C] transition-all duration-300 hover:border-[#C2410C]/40 dark:hover:border-[#FF7A18]/40 focus:outline-none focus:ring-2 focus:ring-[#C2410C] dark:focus:ring-[#FF7A18] ${
            isVertical ? "w-full max-w-[300px] mx-auto aspect-[9/16]" : "w-full aspect-[16/9]"
          }`}
        >
          {/* REPLACE WITH REAL FILE */}
          {shouldLoad && !hasError && (
            <video
              ref={videoRef}
              src={film.src}
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setHasError(true)}
              className="h-full w-full object-contain"
            />
          )}

          {(!shouldLoad || hasError) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center select-none bg-[#FAF8F5]/60 dark:bg-[#0B0B0C]/60">
              <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C2410C]/30 dark:border-[#FF7A18]/30 bg-[#C2410C]/10 dark:bg-[#FF7A18]/10 text-[#C2410C] dark:text-[#FF7A18]">
                <Play className="h-5 w-5 ml-0.5" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#16150F] dark:text-[#F2F0ED]">
                {film.aspectLabel} Video Placeholder
              </span>
              <span className="mt-1 text-xs font-medium text-[#6B6862] dark:text-[#8A8A8F]">
                [REPLACE WITH REAL FILE]
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
            <Volume2 className="h-3 w-3 text-[#FF7A18]" />
            <span>{isPreviewing ? "Tap for sound" : "Click for sound"}</span>
          </div>
        </div>
      </div>

      {/* Editorial Details */}
      <div className="space-y-4">
        <p className="text-[#16150F] dark:text-[#F2F0ED]">
          <span className="font-bold text-[#C2410C] dark:text-[#FF7A18]">
            Problem:
          </span>{" "}
          {film.problem}
        </p>
        <p className="text-[#16150F] dark:text-[#F2F0ED]">
          <span className="font-bold text-[#C2410C] dark:text-[#FF7A18]">
            What I made:
          </span>{" "}
          {film.made}
        </p>
        <p className="text-[#16150F] dark:text-[#F2F0ED]">
          <span className="font-bold text-[#C2410C] dark:text-[#FF7A18]">
            Time taken:
          </span>{" "}
          {film.timeTaken}
        </p>
        <p className="text-[#16150F] dark:text-[#F2F0ED]">
          <span className="font-bold text-[#C2410C] dark:text-[#FF7A18]">
            Result:
          </span>{" "}
          {film.result}
        </p>
      </div>
    </section>
  );
}

export default function AiAdFilmsPage() {
  const { t } = useLanguage();
  const [selectedFilm, setSelectedFilm] = useState<AiFilmItem | null>(null);
  const [modalVideoError, setModalVideoError] = useState(false);
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const openLightbox = (film: AiFilmItem) => {
    setModalVideoError(false);
    setSelectedFilm(film);
  };

  const closeLightbox = () => {
    setSelectedFilm(null);
  };

  useEffect(() => {
    if (!selectedFilm) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedFilm]);

  const lightboxModal = (
    <AnimatePresence>
      {selectedFilm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={selectedFilm.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col items-center max-w-[92vw] max-h-[92vh] rounded-xl border border-white/10 bg-[#141416] p-4 sm:p-6 text-white shadow-2xl"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2 text-white transition-colors hover:bg-black"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              className={`relative overflow-hidden rounded-lg bg-[#0B0B0C] flex items-center justify-center ${
                selectedFilm.aspectRatio === "aspect-[9/16]"
                  ? "h-[68vh] max-h-[720px] aspect-[9/16] max-w-full"
                  : "w-[85vw] max-w-4xl aspect-[16/9] max-h-[72vh]"
              }`}
            >
              {/* REPLACE WITH REAL FILE */}
              {!modalVideoError ? (
                <video
                  src={selectedFilm.src}
                  controls
                  autoPlay
                  playsInline
                  onError={() => setModalVideoError(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#8A8A8F]">
                  <Play className="h-10 w-10 text-[#FF7A18] mb-3" />
                  <p className="text-base font-bold text-white mb-1">
                    {selectedFilm.title}
                  </p>
                  <p className="text-xs sm:text-sm">
                    Drop your {selectedFilm.aspectLabel} video file at{" "}
                    <code className="text-[#FF7A18]">public{selectedFilm.src}</code>
                  </p>
                  <p className="mt-2 text-xs text-[#8A8A8F]">
                    [REPLACE WITH REAL FILE]
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 w-full text-center">
              <p className="text-base font-bold text-white">
                {selectedFilm.title}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#8A8A8F]">
                Client: {selectedFilm.client} · {selectedFilm.timeTaken}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <main className="min-h-screen bg-[#FAF8F5] transition-colors duration-300 dark:bg-[#0B0B0C] px-6 sm:px-8 py-16 md:py-24 text-[#16150F] dark:text-[#F2F0ED]">
      <div className="mx-auto max-w-[700px]">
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

        {/* Header Title & Subtitle */}
        <header className="mb-10 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#16150F] dark:text-[#F2F0ED] mb-3 md:mb-4">
            AI Ad Films & Reels
          </h1>
          <p className="text-base sm:text-lg text-[#6B6862] dark:text-[#8A8A8F] font-medium">
            Brand films and campaign reels made end to end with AI, from script to final cut · [X] films
          </p>
        </header>

        {/* All 5 AI Films & Reels */}
        <article className="text-[16px] md:text-[17px] lg:text-[19px] leading-[1.7] space-y-12 md:space-y-16">
          {AI_FILMS.map((film) => (
            <FilmSection
              key={film.id}
              film={film}
              onOpenLightbox={openLightbox}
            />
          ))}
        </article>

        {/* Footer Navigation & Contact CTA */}
        <div className="mt-16 md:mt-24 pt-8 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-[#6B6862] dark:text-[#8A8A8F] transition-colors hover:text-[#C2410C] dark:hover:text-[#FF7A18] group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>{t("molly.backToHome")}</span>
          </Link>

          <Link
            href="/#contact"
            className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#C2410C] hover:bg-[#9A3412] dark:bg-[#FF7A18] dark:hover:bg-[#FF9147] text-white dark:text-[#0B0B0C] px-5 py-2.5 text-[15px] font-bold transition-colors duration-200 ease-out shadow-xs select-none"
          >
            <span>Want an ad film like this?</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-[3px]" />
          </Link>
        </div>
      </div>

      {/* Render modal in document.body so transformed page wrappers never offset fixed positioning */}
      {isClient ? createPortal(lightboxModal, document.body) : null}
    </main>
  );
}

