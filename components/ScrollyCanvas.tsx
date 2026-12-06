"use client";

import { useRef, useEffect, useCallback } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

export default function ScrollyCanvas({ frameCount = 90 }: { frameCount?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>(new Array(frameCount));
  const currentIndexRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const imgs = imagesRef.current;
    const img = imgs[index] || imgs[0];
    if (!img || !img.complete || (img.naturalWidth || img.width) === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Measure actual CSS box so mobile dynamic address bar changes never stretch canvas
    const rect = stage.getBoundingClientRect();
    const cssWidth = Math.max(1, Math.round(rect.width));
    const cssHeight = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const backingWidth = Math.round(cssWidth * dpr);
    const backingHeight = Math.round(cssHeight * dpr);

    if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
      canvas.width = backingWidth;
      canvas.height = backingHeight;
    }

    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;
    const canvasRatio = cssWidth / cssHeight;
    const imgRatio = imgW / imgH;

    let drawWidth = cssWidth;
    let drawHeight = cssHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = cssWidth / imgRatio;
      offsetY = (cssHeight - drawHeight) * 0.38;
    } else {
      drawWidth = cssHeight * imgRatio;
      offsetX = (cssWidth - drawWidth) / 2;
    }

    ctx.fillStyle = "#121212";
    ctx.fillRect(0, 0, cssWidth, cssHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Preload first frame immediately, defer remaining frames to avoid network saturation during LCP
  useEffect(() => {
    const firstImg = new Image();
    firstImg.src = "/sequence/frame_000.png";
    firstImg.onload = () => {
      imagesRef.current[0] = firstImg;
      renderFrame(currentIndexRef.current);
    };

    const loadRemainingFrames = () => {
      for (let i = 1; i < frameCount; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, "0");
        img.src = `/sequence/frame_${paddedIndex}.png`;
        img.onload = () => {
          imagesRef.current[i] = img;
        };
      }
    };

    let timer: ReturnType<typeof setTimeout> | undefined;
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(() => {
        timer = setTimeout(loadRemainingFrames, 300);
      });
    } else {
      timer = setTimeout(loadRemainingFrames, 500);
    }

    const redrawCurrent = () => {
      const progress = scrollYProgress.get();
      const idx = Math.min(frameCount - 1, Math.max(0, Math.floor(progress * frameCount)));
      currentIndexRef.current = idx;
      renderFrame(idx);
    };

    let ro: ResizeObserver | undefined;
    if (stageRef.current && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(redrawCurrent);
      ro.observe(stageRef.current);
    }

    window.addEventListener("resize", redrawCurrent, { passive: true });
    window.addEventListener("orientationchange", redrawCurrent, { passive: true });
    window.visualViewport?.addEventListener("resize", redrawCurrent, { passive: true });

    return () => {
      if (timer) clearTimeout(timer);
      ro?.disconnect();
      window.removeEventListener("resize", redrawCurrent);
      window.removeEventListener("orientationchange", redrawCurrent);
      window.visualViewport?.removeEventListener("resize", redrawCurrent);
    };
  }, [frameCount, renderFrame, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const frameIndex = Math.min(frameCount - 1, Math.max(0, Math.floor(latest * frameCount)));
    currentIndexRef.current = frameIndex;
    requestAnimationFrame(() => renderFrame(frameIndex));
  });

  return (
    <div
      ref={containerRef}
      className="relative h-[500vh] w-full bg-[#121212] transition-colors duration-300"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100dvh] min-h-[100svh] w-full overflow-hidden bg-[#121212]"
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
        />
      </div>
    </div>
  );
}
