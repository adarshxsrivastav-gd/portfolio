"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "./LanguageProvider";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "selected-work", label: "Work", href: "/#selected-work" },
  { id: "beyond-execution", label: "Expertise", href: "/#beyond-execution" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function HeaderActions() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Track compact scroll state
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active homepage section via IntersectionObserver
  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.15, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const effectiveActive =
    pathname !== "/"
      ? pathname.startsWith("/ai-ad-films") ||
        pathname.startsWith("/video-and-motions") ||
        pathname.startsWith("/work")
        ? "selected-work"
        : "beyond-execution"
      : activeSection;

  const openCommandMenu = () => {
    window.dispatchEvent(new CustomEvent("open-command-menu"));
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-3 sm:px-6 pt-3 sm:pt-5">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto liquid-glass flex w-full max-w-5xl items-center justify-between gap-2 rounded-full transition-all duration-300 ${
          isScrolled ? "px-3 py-1.5 sm:px-4 sm:py-1.5" : "px-3.5 py-2 sm:px-5 sm:py-2"
        }`}
      >
        {/* Left: Compact Brand / Mobile Menu Trigger */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex md:hidden h-11 w-11 items-center justify-center rounded-full text-[#16150F] dark:text-[#F5F5F7] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            href="/#home"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs sm:text-sm font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7] hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors whitespace-nowrap"
          >
            <span>AS</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C2410C] dark:bg-[#FF6B00]" aria-hidden="true" />
          </Link>
        </div>

        {/* Center: Desktop Liquid Glass Links */}
        <div className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = effectiveActive === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-2.5 lg:px-3.5 py-1.5 text-xs lg:text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                  isActive
                    ? "text-[#16150F] dark:text-[#F5F5F7] font-semibold"
                    : "text-[#52504A] dark:text-[#A1A1AA] hover:text-[#16150F] dark:hover:text-[#F5F5F7]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-black/[0.08] dark:bg-white/[0.12] border border-black/[0.06] dark:border-white/[0.10]"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right: Quick Command, Resume, Language & Theme */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={openCommandMenu}
            title="Quick Navigation (Ctrl+K)"
            aria-label="Search quick navigation"
            className="hidden lg:inline-flex h-9 items-center gap-1.5 rounded-full border border-black/[0.10] dark:border-white/[0.10] bg-black/[0.03] dark:bg-white/[0.04] px-3 text-xs font-medium text-[#52504A] dark:text-[#A1A1AA] hover:text-[#16150F] dark:hover:text-[#F5F5F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[11px] font-semibold">Search</span>
          </button>

          <a
            href="/resume.pdf"
            download
            title={t("header.downloadResume")}
            aria-label={t("header.downloadResume")}
            className="inline-flex min-h-[44px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] dark:bg-[#FF6B00] dark:hover:bg-[#FF914D] text-white dark:text-[#080808] px-3 sm:px-3.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF914D]"
          >
            <Download className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t("header.resume")}</span>
          </a>

          <LanguageToggle />
          <ThemeToggle />
        </div>
      </nav>

      {/* Mobile Liquid Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-auto liquid-glass fixed inset-x-3 top-20 z-[99] rounded-2xl p-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = effectiveActive === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#C2410C]/10 dark:bg-[#FF6B00]/15 text-[#C2410C] dark:text-[#FF6B00]"
                        : "text-[#16150F] dark:text-[#F5F5F7] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C2410C] dark:bg-[#FF6B00]" />
                    )}
                  </Link>
                );
              })}
              <a
                href="/resume.pdf"
                download
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C2410C] dark:bg-[#FF6B00] text-white dark:text-[#080808] px-4 py-2.5 text-sm font-bold"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t("header.downloadResume")}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
