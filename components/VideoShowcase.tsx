"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { parseVideoSource } from "@/lib/videoEmbeds";

export interface VideoCardItem {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  aspectRatio?: "9:16" | "16:9";
  client?: string;
  turnaround?: string;
  hasDarkThumb?: boolean;
}

function VideoGridCard({
  item,
  index,
  onSelect,
}: {
  item: VideoCardItem;
  index: number;
  onSelect: (item: VideoCardItem) => void;
}) {
  const parsed = parseVideoSource(item.videoUrl);
  const [thumbError, setThumbError] = useState(false);
  const [thumbLoaded, setThumbLoaded] = useState(false);

  const isPlaceholder = parsed.kind === "placeholder" || !parsed.thumbnailUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: Math.min(index * 0.05, 0.35), duration: 0.4, ease: "easeOut" }}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(item);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Play ${item.title}`}
      className="group relative flex flex-col h-full w-full cursor-pointer overflow-hidden rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] transition-all duration-300 hover:border-[#C2410C]/40 dark:hover:border-[#FF7A18]/40 focus:outline-none focus:ring-2 focus:ring-[#C2410C] dark:focus:ring-[#FF7A18]"
    >
      {/* Thumbnail Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] dark:bg-[#0B0B0C]">
        {!isPlaceholder && !thumbError && parsed.thumbnailUrl && (
          <Image
            src={parsed.thumbnailUrl}
            alt={item.title}
            fill
            unoptimized
            loading={index < 3 ? "eager" : "lazy"}
            referrerPolicy="no-referrer"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onLoad={() => setThumbLoaded(true)}
            onError={() => setThumbError(true)}
            className={`object-cover transition-all duration-400 ease-out group-hover:scale-[1.03] ${
              thumbLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {(isPlaceholder || thumbError || !thumbLoaded) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center select-none bg-[#FAF8F5] dark:bg-[#141416]">
            <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C2410C]/30 dark:border-[#FF7A18]/30 bg-[#C2410C]/10 dark:bg-[#FF7A18]/10 text-[#C2410C] dark:text-[#FF7A18]">
              <Play className="h-5 w-5 ml-0.5" />
            </div>
            <span className="text-xs font-semibold text-[#16150F] dark:text-[#F2F0ED]">
              {isPlaceholder ? "Coming soon" : item.title}
            </span>
          </div>
        )}

        {!isPlaceholder && !thumbError && thumbLoaded && item.hasDarkThumb && (
          <div className="pointer-events-none absolute inset-x-4 top-4 rounded-xl border border-[#FF6B00]/30 bg-[#080808]/85 px-4 py-2.5 text-center backdrop-blur-sm">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF6B00]">
              {item.turnaround ?? "16:9 Commercial Film"}
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#F5F5F7]">
              {item.title}
            </p>
            {item.client && (
              <p className="text-[11px] text-[#A1A1AA]">{item.client}</p>
            )}
          </div>
        )}

        {/* Play indicator overlay — shown only over loaded thumbnails */}
        {!isPlaceholder && !thumbError && thumbLoaded && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white shadow-sm backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
              <Play className="h-5 w-5 fill-white ml-0.5" />
            </div>
          </div>
        )}

        {isPlaceholder && (
          <div className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white">
            Coming soon
          </div>
        )}
      </div>

      {/* Card Text Content */}
      <div className="p-5 flex flex-col flex-grow justify-between bg-white dark:bg-[#141416]">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#16150F] dark:text-[#F2F0ED] tracking-tight group-hover:text-[#C2410C] dark:group-hover:text-[#FF7A18] transition-colors">
            {item.title}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#6B6862] dark:text-[#8A8A8F]">
            {item.description}
          </p>
        </div>

        <div className="mt-4 h-[2px] w-full scale-x-0 group-hover:scale-x-100 origin-left bg-[#C2410C] dark:bg-[#FF7A18] transition-transform duration-300 ease-out" />
      </div>
    </motion.div>
  );
}

export function VideoShowcase({ items }: { items: VideoCardItem[] }) {
  const [selectedItem, setSelectedItem] = useState<VideoCardItem | null>(null);
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem]);

  const selectedSource = selectedItem ? parseVideoSource(selectedItem.videoUrl) : null;

  const lightboxModal = (
    <AnimatePresence>
      {selectedItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/88 p-4 sm:p-8 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col items-center w-full max-w-4xl max-h-[92vh] rounded-2xl border border-white/15 bg-[#0D0D10] p-4 sm:p-6 text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-3 right-3 z-10 rounded-full border border-white/15 bg-black/75 p-2 text-white transition-colors hover:bg-[#FF6B00] hover:text-[#080808]"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              className={`relative overflow-hidden rounded-lg bg-[#080808] flex items-center justify-center ${
                selectedItem.aspectRatio === "9:16"
                  ? "w-full max-w-[380px] aspect-[9/16] max-h-[68vh]"
                  : "w-full aspect-video max-h-[68vh]"
              }`}
            >
              {selectedSource?.embedUrl ? (
                <iframe
                  key={selectedItem.id}
                  src={selectedSource.embedUrl}
                  title={selectedItem.title}
                  allow="autoplay; fullscreen; encrypted-media"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#8A8A8F]">
                  <Play className="h-10 w-10 text-[#FF7A18] mb-3" />
                  <p className="text-base font-bold text-white mb-1">
                    {selectedItem.title}
                  </p>
                  <p className="text-sm text-[#8A8A8F]">Coming soon</p>
                </div>
              )}
            </div>

            <div className="mt-4 w-full text-center">
              <p className="text-base font-bold text-white">{selectedItem.title}</p>
              <p className="mt-1 text-xs sm:text-sm text-[#8A8A8F]">
                {selectedItem.description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <VideoGridCard
            key={item.id}
            item={item}
            index={index}
            onSelect={setSelectedItem}
          />
        ))}
      </div>

      {/* Render modal in document.body so transformed page wrappers never offset fixed positioning */}
      {isClient ? createPortal(lightboxModal, document.body) : null}
    </>
  );
}

