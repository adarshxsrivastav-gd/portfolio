"use client";

import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { parseVideoSource } from "@/lib/videoEmbeds";
import { CatalogVideoItem } from "@/lib/videoCatalog";

interface CinematicVideoCarouselProps {
  items: CatalogVideoItem[];
  sectionLabel?: string;
}

const emptySubscribe = () => () => {};

function subscribeReducedMotion(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CinematicVideoCarousel({
  items,
  sectionLabel = "AI Films & Ads Cinema Showcase",
}: CinematicVideoCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const floatPosRef = useRef<number>(0);
  const isAutoPlayingRef = useRef<boolean>(false);
  const touchResumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepResumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [modalItemIndex, setModalItemIndex] = useState<number | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchPaused, setIsTouchPaused] = useState(false);
  const [isStepping, setIsStepping] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});
  const [loadedThumbIds, setLoadedThumbIds] = useState<Record<string, boolean>>({});
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  // Clean up interaction timers
  useEffect(() => {
    return () => {
      if (touchResumeTimerRef.current) clearTimeout(touchResumeTimerRef.current);
      if (stepResumeTimerRef.current) clearTimeout(stepResumeTimerRef.current);
    };
  }, []);

  // Track tab visibility
  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Track intersection visibility so offscreen carousel pauses cleanly
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInViewport(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isAutoPlaying =
    !userPaused &&
    !isHovered &&
    !isTouchPaused &&
    !isStepping &&
    selectedId === null &&
    modalItemIndex === null &&
    isInViewport &&
    isTabVisible &&
    !prefersReducedMotion;

  useEffect(() => {
    isAutoPlayingRef.current = isAutoPlaying;
  }, [isAutoPlaying]);

  // Continuous slow RIGHT-TO-LEFT (←) scroll loop (increasing scrollLeft moves items RTL).
  // Uses direct float accumulator without CSS scroll-smooth on the element so iOS Safari,
  // Android Chrome, Brave, and desktop all scroll smoothly and seamlessly loop forever.
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp || !isAutoPlaying) return;

    floatPosRef.current = vp.scrollLeft;
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 36;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const halfWidth = vp.scrollWidth / 2;
      if (halfWidth > 0) {
        floatPosRef.current += speedPxPerSec * dt;
        if (floatPosRef.current >= halfWidth) {
          floatPosRef.current -= halfWidth;
        }
        const nextPx = Math.floor(floatPosRef.current);
        if (Math.abs(vp.scrollLeft - nextPx) >= 1) {
          vp.scrollLeft = nextPx;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isAutoPlaying]);

  // Sync floatPosRef only when user/manual interaction controls scrolling (eliminates onScroll async race)
  const handleViewportScroll = useCallback(() => {
    if (isAutoPlayingRef.current) return;
    const vp = viewportRef.current;
    if (!vp) return;

    const halfWidth = vp.scrollWidth / 2;
    if (halfWidth > 0 && vp.scrollLeft >= halfWidth) {
      vp.scrollLeft -= halfWidth;
    }
    floatPosRef.current = vp.scrollLeft;
  }, []);

  // Touchscreens pause only during active touch/swipe, then resume automatically
  const handleTouchStart = useCallback(() => {
    if (touchResumeTimerRef.current) clearTimeout(touchResumeTimerRef.current);
    setIsTouchPaused(true);
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (touchResumeTimerRef.current) clearTimeout(touchResumeTimerRef.current);
    touchResumeTimerRef.current = setTimeout(() => {
      setIsTouchPaused(false);
    }, 1600);
  }, []);

  // Mouse hover only pauses on devices that genuinely support fine-pointer hover (never sticky on touch)
  const handlePointerEnter = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType === "mouse" &&
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      setIsHovered(true);
    }
  }, []);

  const handlePointerLeave = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      setIsHovered(false);
    }
  }, []);

  const stepCarousel = useCallback((direction: "prev" | "next") => {
    const vp = viewportRef.current;
    if (!vp) return;
    const halfWidth = vp.scrollWidth / 2;
    const step = Math.min(340, vp.clientWidth * 0.72);

    if (stepResumeTimerRef.current) clearTimeout(stepResumeTimerRef.current);
    setIsStepping(true);

    if (direction === "prev") {
      if (vp.scrollLeft <= 20 && halfWidth > 0) {
        vp.scrollLeft += halfWidth;
      }
      vp.scrollBy({ left: -step, behavior: "smooth" });
    } else {
      if (halfWidth > 0 && vp.scrollLeft + step >= halfWidth) {
        vp.scrollLeft -= halfWidth;
      }
      vp.scrollBy({ left: step, behavior: "smooth" });
    }

    stepResumeTimerRef.current = setTimeout(() => {
      if (viewportRef.current) {
        floatPosRef.current = viewportRef.current.scrollLeft;
      }
      setIsStepping(false);
    }, 520);
  }, []);

  const openModalByIndex = useCallback(
    (idx: number, triggerEl?: HTMLElement | null) => {
      triggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
      setSelectedId(items[idx]?.id ?? null);
      setModalItemIndex(idx);
    },
    [items]
  );

  const closeModal = useCallback(() => {
    setModalItemIndex(null);
    setTimeout(() => {
      triggerRef.current?.focus();
    }, 0);
  }, []);

  // Keyboard handlers & body scroll lock when Cinema Mode is open
  useEffect(() => {
    if (modalItemIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowRight") {
        setModalItemIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft") {
        setModalItemIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalItemIndex, items.length, closeModal]);

  const activeModalItem = modalItemIndex !== null ? items[modalItemIndex] : null;
  const activeModalParsed = activeModalItem
    ? parseVideoSource(activeModalItem.videoUrl)
    : null;

  // Duplicate list once for seamless RTL loop (unless reduced motion)
  const loopItems = prefersReducedMotion ? items : [...items, ...items];

  return (
    <div
      ref={sectionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={sectionLabel}
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {/* Top Cinema Control Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[#52504A] dark:text-[#A1A1AA]">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              isAutoPlaying
                ? "bg-[#C2410C] dark:bg-[#FF6B00] animate-pulse"
                : "bg-[#6B6862] dark:bg-[#777780]"
            }`}
          />
          <span>
            {selectedId
              ? "Film selected — press Watch to open Cinema Mode"
              : userPaused || prefersReducedMotion
              ? "Reel paused — swipe, use arrows, or click a film"
              : "Live showcase rolling right-to-left · Hover or tap to inspect"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {selectedId && (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="min-h-[40px] rounded-full border border-black/[0.10] dark:border-white/[0.12] bg-white dark:bg-[#101010] px-3 py-1.5 text-xs font-semibold text-[#52504A] dark:text-[#A1A1AA] hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors"
            >
              Clear selection
            </button>
          )}
          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "Resume carousel" : "Pause carousel"}
              className="inline-flex h-10 sm:h-9 items-center gap-1.5 rounded-full border border-black/[0.10] dark:border-white/[0.12] bg-white dark:bg-[#101010] px-3.5 text-xs font-semibold text-[#16150F] dark:text-[#F5F5F7] hover:border-[#C2410C]/40 dark:hover:border-[#FF6B00]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            >
              {userPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 fill-current text-[#C2410C] dark:text-[#FF6B00]" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#C2410C] dark:text-[#FF6B00]" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => stepCarousel("prev")}
            aria-label="Previous film"
            className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-black/[0.10] dark:border-white/[0.12] bg-white dark:bg-[#101010] text-[#16150F] dark:text-[#F5F5F7] hover:border-[#C2410C]/40 dark:hover:border-[#FF6B00]/40 hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => stepCarousel("next")}
            aria-label="Next film"
            className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-black/[0.10] dark:border-white/[0.12] bg-white dark:bg-[#101010] text-[#16150F] dark:text-[#F5F5F7] hover:border-[#C2410C]/40 dark:hover:border-[#FF6B00]/40 hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Viewport (NO CSS scroll-smooth so rAF runs seamlessly on mobile & desktop) */}
      <div className="relative">
        {/* Soft editorial edge masks on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#FAF8F5] dark:from-[#080808] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#FAF8F5] dark:from-[#080808] to-transparent z-10"
        />

        <div
          ref={viewportRef}
          onScroll={handleViewportScroll}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className="flex gap-5 overflow-x-auto py-7 px-3 sm:px-5 no-scrollbar touch-pan-x touch-pan-y"
          style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
        >
          {loopItems.map((item, loopIdx) => {
            const canonicalIdx = loopIdx % items.length;
            const isClone = loopIdx >= items.length;
            const parsed = parseVideoSource(item.videoUrl);
            const isSelected = selectedId === item.id;
            const thumbFailed = failedThumbIds[item.id];
            const thumbLoaded = Boolean(loadedThumbIds[item.id]);
            const isLandscape = item.aspectRatio === "16:9";

            return (
              <article
                key={`${item.id}-${loopIdx}`}
                aria-hidden={isClone ? "true" : undefined}
                onClick={(e) => {
                  if (isClone) {
                    openModalByIndex(canonicalIdx, e.currentTarget);
                    return;
                  }
                  if (isSelected) {
                    openModalByIndex(canonicalIdx, e.currentTarget);
                  } else {
                    setSelectedId(item.id);
                  }
                }}
                className={`group relative flex-shrink-0 w-[238px] sm:w-[270px] md:w-[290px] rounded-2xl border bg-white dark:bg-[#101010] overflow-hidden cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? "scale-[1.05] z-20 border-[#C2410C] dark:border-[#FF6B00] ring-2 ring-[#C2410C]/45 dark:ring-[#FF6B00]/50 shadow-xl"
                    : "border-black/[0.08] dark:border-white/[0.10] hover:scale-[1.03] hover:border-[#C2410C]/50 dark:hover:border-[#FF6B00]/50 hover:shadow-lg"
                }`}
              >
                {/* Film Poster Frame (uniform cinema window that respects ratio safely via backdrop) */}
                <div className="relative h-[300px] sm:h-[340px] w-full overflow-hidden bg-[#121214]">
                  {(!parsed.thumbnailUrl || thumbFailed || !thumbLoaded) && (
                    <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-2 bg-[#16161A] px-5 text-center">
                      <Film className="h-7 w-7 text-[#FF6B00]" />
                      <span className="text-xs font-semibold text-[#F5F5F7]">
                        {item.title}
                      </span>
                    </div>
                  )}

                  {mounted && parsed.thumbnailUrl && !thumbFailed && (
                    <>
                      {/* Soft ambient backdrop when video is landscape inside tall showcase card */}
                      {isLandscape && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={parsed.thumbnailUrl}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`absolute inset-0 h-full w-full object-cover scale-125 blur-xl transition-opacity duration-300 ${
                            thumbLoaded ? "opacity-35" : "opacity-0"
                          }`}
                        />
                      )}
                      <div
                        className={`relative h-full w-full flex items-center justify-center ${
                          isLandscape ? "p-3" : ""
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={parsed.thumbnailUrl}
                          alt={`${item.title} — ${item.client}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onLoad={() =>
                            setLoadedThumbIds((prev) =>
                              prev[item.id] ? prev : { ...prev, [item.id]: true }
                            )
                          }
                          onError={() =>
                            setFailedThumbIds((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className={`${
                            isLandscape
                              ? "w-full aspect-video object-cover rounded-lg border border-white/15 shadow-lg"
                              : "h-full w-full object-cover"
                          } transition-all duration-500 group-hover:scale-[1.03] ${
                            thumbLoaded ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </div>
                    </>
                  )}

                  {/* Editorial Slate Overlay for Dark Opening Frame Thumbnails (e.g. Better Nutrition 16:9) */}
                  {item.hasDarkThumb && (
                    <div className="pointer-events-none absolute inset-x-3 top-1/2 -translate-y-1/2 rounded-xl border border-[#FF6B00]/30 bg-[#080808]/85 px-4 py-3 text-center backdrop-blur-sm">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF6B00]">
                        {item.turnaround ?? "16:9 Commercial Film"}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#F5F5F7]">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#A1A1AA]">{item.client}</p>
                    </div>
                  )}

                  {/* Gradient scrim for text/button legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35"
                  />

                  {/* Top Badges: Index + Aspect Ratio */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-black/75 border border-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-white backdrop-blur-sm">
                      {String(canonicalIdx + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full bg-black/75 border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#FF914D] backdrop-blur-sm">
                      {item.aspectRatio}
                    </span>
                  </div>

                  {/* Center / Bottom Play Action */}
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF914D] truncate">
                        {item.client}
                      </p>
                      <h4 className="text-base font-bold text-white leading-tight truncate">
                        {item.title}
                      </h4>
                    </div>

                    <button
                      type="button"
                      tabIndex={isClone ? -1 : 0}
                      aria-label={`Play ${item.title} in Cinema Mode`}
                      onClick={(e) => {
                        e.stopPropagation();
                        openModalByIndex(canonicalIdx, e.currentTarget);
                      }}
                      className="flex-shrink-0 inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#C2410C] dark:bg-[#FF6B00] text-white dark:text-[#080808] shadow-lg transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    </button>
                  </div>
                </div>

                {/* Metadata Body */}
                <div className="p-4 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF6B00] truncate">
                    {item.category}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#52504A] dark:text-[#A1A1AA] line-clamp-2 min-h-[2.5rem]">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    tabIndex={isClone ? -1 : 0}
                    onClick={(e) => {
                      e.stopPropagation();
                      openModalByIndex(canonicalIdx, e.currentTarget);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16150F] dark:text-[#F5F5F7] hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors pt-1"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-[#C2410C] dark:text-[#FF6B00]" />
                    <span>{isSelected ? "Watch Now in Cinema Mode" : "Open Cinema Player"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Cinema Mode Lightbox Modal (lazy iframe on open, aspect-ratio preserved) */}
      {mounted &&
        activeModalItem &&
        activeModalParsed &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeModalItem.title} — Cinema Mode`}
            onClick={closeModal}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 dark:bg-black/92 p-4 sm:p-6 md:p-10 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col w-full max-w-4xl max-h-[92dvh] rounded-2xl border border-black/[0.12] dark:border-white/15 bg-white dark:bg-[#0D0D10] text-[#16150F] dark:text-white p-4 sm:p-6 shadow-2xl overflow-hidden transition-colors duration-300"
            >
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-black/[0.08] dark:border-white/10">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-1">
                    <span>{activeModalItem.client}</span>
                    <span className="text-black/25 dark:text-white/30">·</span>
                    <span>{activeModalItem.category}</span>
                    <span className="text-black/25 dark:text-white/30">·</span>
                    <span>{activeModalItem.aspectRatio}</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-[#16150F] dark:text-white truncate">
                    {activeModalItem.title}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close Cinema Mode"
                  autoFocus
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-black/[0.12] dark:border-white/20 bg-black/[0.04] dark:bg-white/10 text-[#16150F] dark:text-white hover:bg-[#C2410C] dark:hover:bg-[#FF6B00] hover:text-white dark:hover:text-[#080808] hover:border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Aspect-Ratio Preserved Video Frame */}
              <div className="relative my-4 flex items-center justify-center overflow-hidden">
                {activeModalParsed.embedUrl ? (
                  <div
                    className={`relative overflow-hidden rounded-xl bg-black border border-white/15 shadow-2xl ${
                      activeModalItem.aspectRatio === "16:9"
                        ? "w-full aspect-video max-h-[62dvh]"
                        : "h-[60dvh] max-h-[620px] max-w-full aspect-[9/16]"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-4"
                    >
                      <Film className="h-7 w-7 text-[#FF6B00] animate-pulse" />
                      <span className="text-xs font-medium text-[#A1A1AA]">
                        Loading {activeModalItem.aspectRatio} Cinema Player...
                      </span>
                    </div>
                    <iframe
                      key={activeModalItem.id}
                      src={activeModalParsed.embedUrl}
                      title={activeModalItem.title}
                      allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="relative z-10 h-full w-full border-0"
                    />
                  </div>
                ) : (
                  <div className="flex h-64 w-full flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-black text-center p-6">
                    <Film className="h-8 w-8 text-[#FF6B00]" />
                    <p className="text-sm text-[#A1A1AA]">Video link unavailable.</p>
                  </div>
                )}
              </div>

              {/* Bottom Caption + Prev/Next Cinema Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/[0.08] dark:border-white/10">
                <p className="text-xs sm:text-sm text-[#52504A] dark:text-[#A1A1AA] max-w-xl">
                  {activeModalItem.description}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setModalItemIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + items.length) % items.length
                      )
                    }
                    className="inline-flex h-10 sm:h-9 items-center gap-1 rounded-full border border-black/[0.12] dark:border-white/15 bg-black/[0.03] dark:bg-white/5 px-3 text-xs font-semibold text-[#16150F] dark:text-white hover:border-[#C2410C]/60 dark:hover:border-[#FF6B00]/60 hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <span className="text-xs font-mono text-[#6B6862] dark:text-[#A1A1AA] px-1">
                    {modalItemIndex !== null ? modalItemIndex + 1 : 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setModalItemIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % items.length
                      )
                    }
                    className="inline-flex h-10 sm:h-9 items-center gap-1 rounded-full border border-black/[0.12] dark:border-white/15 bg-black/[0.03] dark:bg-white/5 px-3 text-xs font-semibold text-[#16150F] dark:text-white hover:border-[#C2410C]/60 dark:hover:border-[#FF6B00]/60 hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
