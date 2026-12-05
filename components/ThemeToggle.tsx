"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const handleToggle = () => {
    const isDark = resolvedTheme === "dark";
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={!mounted}
      className="relative flex h-11 w-11 sm:h-9 sm:w-9 flex-shrink-0 items-center justify-center rounded-full border border-black/[0.10] bg-black/[0.04] transition-all hover:scale-105 dark:border-white/[0.12] dark:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
      aria-label="Toggle theme"
    >
      <Moon className="hidden dark:block h-4 w-4 text-[#F5F5F7]" aria-hidden="true" />
      <Sun className="block dark:hidden h-4 w-4 fill-[#16150F] text-[#16150F]" aria-hidden="true" />
    </button>
  );
}
