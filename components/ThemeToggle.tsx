"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  if (!mounted) {
    return <div className="h-11 w-11 sm:h-9 sm:w-9 flex-shrink-0" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex h-11 w-11 sm:h-9 sm:w-9 flex-shrink-0 items-center justify-center rounded-full border border-black/[0.10] bg-black/[0.04] transition-all hover:scale-105 dark:border-white/[0.12] dark:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="moon"
            initial={{ y: -12, opacity: 0, rotate: -60 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 12, opacity: 0, rotate: 60 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute"
          >
            <Moon className="h-4 w-4 text-[#F5F5F7]" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ y: -12, opacity: 0, rotate: -60 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 12, opacity: 0, rotate: 60 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute"
          >
            <Sun className="h-4 w-4 fill-[#16150F] text-[#16150F]" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
