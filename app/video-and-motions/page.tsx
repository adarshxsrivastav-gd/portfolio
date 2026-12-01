"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Play, Volume2, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface VideoWorkItem {
  id: string;
  title: string;
  client: string;
  aiTools: string;
  duration: string;
  aspectRatio: "aspect-[9/16]" | "aspect-[16/9]";
  aspectLabel: "9:16" | "16:9";
  src: string;
}

const VIDEO_WORKS: VideoWorkItem[] = [
  {
    id: "monsoon-dhamaka-gyandhara",
    title: "Monsoon Dhamaka Countdown Reel",
    client: "Gyandhara",
    aiTools: "Made with AI: [tools used]",
    duration: "[X sec]",
    aspectRatio: "aspect-[9/16]",
    aspectLabel: "9:16",
    // REPLACE WITH REAL FILE
    src: "/videos/monsoon-dhamaka-gyandhara.mp4",
  },
  {
    id: "better-nutrition-atta-ad",
    title: "Better Nutrition Atta Ad Film",
    client: "Better Nutrition",
    aiTools: "Made with AI: [tools used]",
    duration: "[X sec]",
    aspectRatio: "aspect-[16/9]",
    aspectLabel: "16:9",
    // REPLACE WITH REAL FILE
    src: "/videos/better-nutrition-atta-ad.mp4",
  },
  {
    id: "independence-day-gyandhara",
    title: "Independence Day Reel",
    client: "Gyandhara",
    aiTools: "Made with AI: [tools used]",
    duration: "[X sec]",
    aspectRatio: "aspect-[9/16]",
    aspectLabel: "9:16",
    // REPLACE WITH REAL FILE
    src: "/videos/independence-day-gyandhara.mp4",
  },
  {
    id: "raksha-bandhan-gyandhara",
    title: "Raksha Bandhan Reel",
    client: "Gyandhara",
    aiTools: "Made with AI: [tools used]",
    duration: "[X sec]",
    aspectRatio: "aspect-[9/16]",
    aspectLabel: "9:16",
    // REPLACE WITH REAL FILE
    src: "/videos/raksha-bandhan-gyandhara.mp4",
  },
  {
    id: "vaama-clinic-reel",
    title: "Vaama Clinic Reel",
    client: "Vaama Clinic",
    aiTools: "Made with AI: [tools used]",
    duration: "[X sec]",
    aspectRatio: "aspect-[9/16]",
    aspectLabel: "9:16",
    // REPLACE WITH REAL FILE
    src: "/videos/vaama-clinic-reel.mp4",
  },
];

function VideoSlotCard({
  item,
  index,
  onOpenLightbox,
}: {
  item: VideoWorkItem;
  index: number;
  onOpenLightbox: (video: VideoWorkItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);

  // Lazy-load video source only when the card enters or nears the viewport
  useEffect(() => {
    const el = cardRef.current;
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
    // On touch devices, first tap starts muted preview; second tap opens lightbox with sound
    if (e.pointerType === "touch" && !isPreviewing) {
      startMutedPreview();
      return;
    }
    onOpenLightbox(item);
  };

  const isVertical = item.aspectRatio === "aspect-[9/16]";

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" }}
      onMouseEnter={startMutedPreview}
      onMouseLeave={stopMutedPreview}
      onClick={handlePointerClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenLightbox(item);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${item.title} — ${item.client}. Click to watch with sound`}
      className="group relative flex flex-col h-full w-full cursor-pointer overflow-hidden rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] transition-all duration-300 hover:border-[#C2410C]/40 dark:hover:border-[#FF7A18]/40 focus:outline-none focus:ring-2 focus:ring-[#C2410C] dark:focus:ring-[#FF7A18]"
    >
      {/* Consistent 4:5 Stage so 9:16 reels and 16:9 films align cleanly without stretching or cropping */}
      <div className="relative w-full aspect-[4/5] flex items-center justify-center bg-[#FAF8F5] dark:bg-[#0B0B0C] p-4 overflow-hidden">
        <div
          className={`relative overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] ${
            isVertical ? "h-full aspect-[9/16]" : "w-full aspect-[16/9]"
          }`}
        >
          {/* REPLACE WITH REAL FILE */}
          {shouldLoad && !hasError && (
            <video
              ref={videoRef}
              src={item.src}
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setHasError(true)}
              className="h-full w-full object-contain"
            />
          )}

          {/* Placeholder shown until real video file is placed at item.src */}
          {(!shouldLoad || hasError) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center select-none bg-[#FAF8F5]/80 dark:bg-[#141416]">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#C2410C]/30 dark:border-[#FF7A18]/30 bg-[#C2410C]/10 dark:bg-[#FF7A18]/10 text-[#C2410C] dark:text-[#FF7A18]">
                <Play className="h-4 w-4 ml-0.5" />
              </div>
              <span className="text-xs font-semibold text-[#16150F] dark:text-[#F2F0ED]">
                {item.aspectLabel} Video Placeholder
              </span>
              <span className="mt-1 text-[11px] font-medium text-[#6B6862] dark:text-[#8A8A8F]">
                [REPLACE WITH REAL FILE]
              </span>
            </div>
          )}

          {/* Subtle status badge */}
          <div className="pointer-events-none absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
            <Volume2 className="h-3 w-3 text-[#FF7A18]" />
            <span>{isPreviewing ? "Tap for sound" : item.aspectLabel}</span>
          </div>
        </div>
      </div>

      {/* Video Metadata */}
      <div className="p-5 flex flex-col flex-grow justify-between bg-white dark:bg-[#141416]">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF7A18]">
              {item.client}
            </span>
            <span className="text-xs font-medium text-[#6B6862] dark:text-[#8A8A8F]">
              {item.duration}
            </span>
          </div>
          <h2 className="text-base font-bold text-[#16150F] dark:text-[#F2F0ED] tracking-tight group-hover:text-[#C2410C] dark:group-hover:text-[#FF7A18] transition-colors">
            {item.title}
          </h2>
          <p className="mt-1.5 text-sm text-[#6B6862] dark:text-[#8A8A8F]">
            {item.aiTools}
          </p>
        </div>

        <div className="mt-4 h-[2px] w-0 bg-[#C2410C] dark:bg-[#FF7A18] transition-all duration-300 group-hover:w-full" />
      </div>
    </motion.div>
  );
}

export default function VideoAndMotionsPage() {
  const { t } = useLanguage();
  const [selectedVideo, setSelectedVideo] = useState<VideoWorkItem | null>(null);
  const [modalVideoError, setModalVideoError] = useState(false);
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const openLightbox = (video: VideoWorkItem) => {
    setModalVideoError(false);
    setSelectedVideo(video);
  };

  const closeLightbox = () => {
    setSelectedVideo(null);
  };

  // Close lightbox on Escape key
  useEffect(() => {
    if (!selectedVideo) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedVideo]);

  const lightboxModal = (
    <AnimatePresence>
      {selectedVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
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
                selectedVideo.aspectRatio === "aspect-[9/16]"
                  ? "h-[68vh] max-h-[720px] aspect-[9/16] max-w-full"
                  : "w-[85vw] max-w-4xl aspect-[16/9] max-h-[72vh]"
              }`}
            >
              {/* REPLACE WITH REAL FILE */}
              {!modalVideoError ? (
                <video
                  src={selectedVideo.src}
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
                    {selectedVideo.title}
                  </p>
                  <p className="text-xs sm:text-sm">
                    Drop your {selectedVideo.aspectLabel} video file at{" "}
                    <code className="text-[#FF7A18]">public{selectedVideo.src}</code>
                  </p>
                  <p className="mt-2 text-xs text-[#8A8A8F]">
                    [REPLACE WITH REAL FILE]
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 w-full text-center">
              <p className="text-base font-bold text-white">
                {selectedVideo.title} · {selectedVideo.client}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#8A8A8F]">
                {selectedVideo.aiTools} · {selectedVideo.duration}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <main className="min-h-screen bg-transparent">
      <div className="mx-auto max-w-7xl px-8 py-24 md:px-24">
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
            {t("expertise.videoMotions.title")}
          </h1>
          <p className="max-w-3xl text-lg text-[#6B6862] dark:text-[#8A8A8F] md:text-xl mb-12">
            {t("category.videoMotions.desc")}
          </p>
        </motion.div>

        {/* 5-Slot Video Work Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {VIDEO_WORKS.map((item, index) => (
            <VideoSlotCard
              key={item.id}
              item={item}
              index={index}
              onOpenLightbox={openLightbox}
            />
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-16 pt-8 border-t border-black/[0.08] dark:border-white/[0.08] flex justify-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] dark:bg-[#FF7A18] dark:hover:bg-[#FF9147] text-white dark:text-[#0B0B0C] px-8 py-4 text-base font-bold transition-all shadow-sm"
          >
            <span>Want an ad film like this?</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Render modal in document.body so transformed page wrappers never offset fixed positioning */}
      {isClient ? createPortal(lightboxModal, document.body) : null}
    </main>
  );
}
