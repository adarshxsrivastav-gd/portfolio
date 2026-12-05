"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Compass,
  Download,
  Film,
  Home,
  Layers,
  Mail,
  Search,
  Sparkles,
  User,
  X,
} from "lucide-react";

interface CommandAction {
  id: string;
  label: string;
  group: string;
  href?: string;
  download?: boolean;
  icon: React.ReactNode;
}

const ACTIONS: CommandAction[] = [
  { id: "home", label: "Home — Hero", group: "Sections", href: "/#home", icon: <Home className="h-4 w-4" /> },
  { id: "work", label: "Selected Work (Molly, AI Films & Ads, Motion)", group: "Sections", href: "/#selected-work", icon: <Layers className="h-4 w-4" /> },
  { id: "leadership", label: "Beyond Execution — Strategy & Leadership", group: "Sections", href: "/#beyond-execution", icon: <Compass className="h-4 w-4" /> },
  { id: "experience", label: "Professional Experience Timeline", group: "Sections", href: "/#experience", icon: <Briefcase className="h-4 w-4" /> },
  { id: "progress", label: "My Progress — Career Evolution", group: "Sections", href: "/#my-progress", icon: <Compass className="h-4 w-4" /> },
  { id: "lab", label: "Creative Technology & Automation", group: "Sections", href: "/#innovation-lab", icon: <Sparkles className="h-4 w-4" /> },
  { id: "about", label: "About & Professional Tool Stack", group: "Sections", href: "/#about", icon: <User className="h-4 w-4" /> },
  { id: "contact", label: "Ready to build what's next? — Contact", group: "Sections", href: "/#contact", icon: <Mail className="h-4 w-4" /> },
  { id: "molly", label: "Case Study: Molly Brand Mascot System", group: "Case Studies", href: "/work/molly-mascot", icon: <Layers className="h-4 w-4" /> },
  { id: "ai-films", label: "AI Films & Ads Showcase", group: "Case Studies", href: "/ai-ad-films", icon: <Film className="h-4 w-4" /> },
  { id: "edited-films", label: "Edited Films & Motion Showcase", group: "Case Studies", href: "/video-and-motions", icon: <Film className="h-4 w-4" /> },
  { id: "resume", label: "Download Résumé (PDF)", group: "Actions", href: "/resume.pdf", download: true, icon: <Download className="h-4 w-4" /> },
];

const emptySubscribe = () => () => {};

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-menu", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-menu", onOpenEvent);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ACTIONS;
    return ACTIONS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSelect = (item: CommandAction) => {
    setOpen(false);
    setQuery("");
    if (!item.href) return;
    if (item.download) {
      const a = document.createElement("a");
      a.href = item.href;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    router.push(item.href);
  };

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command menu"
          className="fixed inset-0 z-[150] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-black/[0.08] dark:border-white/[0.10] px-4 py-3">
              <Search className="h-4 w-4 text-[#777780] flex-shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, case study, or résumé..."
                className="w-full bg-transparent text-sm text-[#16150F] dark:text-[#F5F5F7] placeholder:text-[#777780] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command menu"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#777780] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] hover:text-[#16150F] dark:hover:text-[#F5F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#777780]">
                  No matching sections found.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="flex w-full min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-[#16150F] dark:text-[#F5F5F7] hover:bg-[#FF6B00]/10 hover:text-[#C2410C] dark:hover:text-[#FF6B00] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
                  >
                    <span className="flex items-center gap-3 font-medium">
                      <span className="text-[#C2410C] dark:text-[#FF6B00]">{item.icon}</span>
                      <span>{item.label}</span>
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777780]">
                      {item.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

