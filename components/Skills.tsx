"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Cpu, Maximize2, Workflow, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface ToolPill {
  name: string;
  iconLight?: string;
  iconDark?: string;
}

const CREATIVE_TOOLS: ToolPill[] = [
  { name: "Photoshop", iconLight: "/icons/adobephotoshop.svg" },
  { name: "Illustrator", iconLight: "/icons/adobeillustrator.svg" },
  { name: "Premiere Pro", iconLight: "/icons/adobepremierepro.svg" },
  { name: "After Effects", iconLight: "/icons/adobeaftereffects.svg" },
  { name: "InDesign", iconLight: "/icons/adobeindesign.svg" },
  { name: "CorelDRAW", iconLight: "/icons/coreldraw.svg" },
  { name: "Canva", iconLight: "/icons/canva.svg" },
  { name: "Figma", iconLight: "/icons/figma.svg" },
];

const AI_TOOLS: ToolPill[] = [
  {
    name: "Higgsfield AI",
    iconLight: "/icons/higgsfield-light.svg",
    iconDark: "/icons/higgsfield-dark.svg",
  },
  { name: "Gemini", iconLight: "/icons/gemini.svg" },
  { name: "Claude", iconLight: "/icons/claude.svg" },
  {
    name: "ChatGPT",
    iconLight: "/icons/openai-light.svg",
    iconDark: "/icons/openai-dark.svg",
  },
  { name: "Google Antigravity", iconLight: "/icons/antigravity.svg" },
  {
    name: "NotebookLM",
    iconLight: "/icons/notebooklm-light.svg",
    iconDark: "/icons/notebooklm-dark.svg",
  },
  { name: "Adobe Firefly", iconLight: "/icons/adobecreativecloud.svg" },
  { name: "Google Flow", iconLight: "/icons/google.svg" },
  { name: "Google Pomelli", iconLight: "/icons/google.svg" },
  { name: "LoveArt" },
];

const AUTOMATION_CAPABILITIES = [
  "Adobe Creative Cloud Automation",
  "CorelDRAW Automation",
  "Canva Automation",
  "AI-Assisted Web Development (Built with AI. Directed by Me.)",
];

function ToolBadge({ tool }: { tool: ToolPill }) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#141416] px-4 py-2 text-xs sm:text-sm font-medium text-[#16150F] dark:text-[#F2F0ED] transition-colors hover:border-[#C2410C]/35 dark:hover:border-[#FF6B00]/35">
      {tool.iconLight && tool.iconDark ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tool.iconLight}
            alt=""
            aria-hidden="true"
            className="h-4 w-4 object-contain dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tool.iconDark}
            alt=""
            aria-hidden="true"
            className="hidden h-4 w-4 object-contain dark:block rounded-[3px]"
          />
        </>
      ) : tool.iconLight ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={tool.iconLight}
          alt=""
          aria-hidden="true"
          className="h-4 w-4 object-contain"
        />
      ) : null}
      <span>{tool.name}</span>
    </span>
  );
}

export default function Skills() {
  const { t, lang } = useLanguage();
  const [isCertLightboxOpen, setIsCertLightboxOpen] = useState(false);
  const [claudeImageError, setClaudeImageError] = useState(false);
  const [claudeImageLoaded, setClaudeImageLoaded] = useState(false);

  const claudeImgSrc = "/images/recognition/claude-101-certificate.webp";

  const SOFT_SKILLS = [
    t("skills.soft.teamwork"),
    t("skills.soft.leadership"),
    t("skills.soft.problemSolving"),
    t("skills.soft.creativeThinking"),
  ];

  const LANGUAGES = [t("skills.lang.hindi"), t("skills.lang.english")];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCertLightboxOpen(false);
      }
    };
    if (isCertLightboxOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isCertLightboxOpen]);

  return (
    <section
      id="skills"
      className="relative z-10 bg-[#FAF8F5] dark:bg-[#0B0B0C] px-6 sm:px-8 py-24 md:py-28 text-[#16150F] dark:text-[#F2F0ED] md:px-24 border-b border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
            Tools, Workflows &amp; Recognition
          </p>
          <h3 className="text-3xl font-extrabold tracking-tight md:text-5xl text-[#16150F] dark:text-[#F2F0ED]">
            {lang === "hi" ? (
              t("skills.heading")
            ) : (
              <>
                Professional{" "}
                <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
                  tools
                </span>{" "}
                &amp; skills
              </>
            )}
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Clean Creative Tools + AI Tools + Compact Automation Strip */}
          <div className="lg:col-span-7 space-y-10 min-w-0">
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-[#6B6862] dark:text-[#8A8A8F]">
                Creative Software
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {CREATIVE_TOOLS.map((tool) => (
                  <ToolBadge key={tool.name} tool={tool} />
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-[#6B6862] dark:text-[#8A8A8F]">
                AI Stack
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {AI_TOOLS.map((tool) => (
                  <ToolBadge key={tool.name} tool={tool} />
                ))}
              </div>
            </div>

            {/* Small, Integrated Workflow Automation & AI-Assisted Direction Component */}
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-3">
                <Workflow className="h-3.5 w-3.5" />
                <span>Workflow Automation &amp; AI Direction</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {AUTOMATION_CAPABILITIES.map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.07] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#0B0B0C] px-3 py-1.5 text-xs font-medium text-[#16150F] dark:text-[#D4D4D8]"
                  >
                    <Cpu className="h-3 w-3 text-[#C2410C] dark:text-[#FF6B00]" />
                    <span>{cap}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Soft Skills, Languages, Claude 101 Recognition */}
          <div className="lg:col-span-5 space-y-10 min-w-0">
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-[#6B6862] dark:text-[#8A8A8F]">
                {t("skills.softSkills")}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] px-4 py-2 text-xs sm:text-sm font-medium text-[#16150F] dark:text-[#F2F0ED]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-[#6B6862] dark:text-[#8A8A8F]">
                {t("skills.languages")}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {LANGUAGES.map((l) => (
                  <span
                    key={l}
                    className="rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] px-4 py-2 text-xs sm:text-sm font-medium text-[#16150F] dark:text-[#F2F0ED]"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-[#6B6862] dark:text-[#8A8A8F]">
                {t("skills.certifications")}
              </h4>
              <div className="editorial-card-hover rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141416] p-5 flex flex-col space-y-4">
                <div>
                  <h5 className="text-base sm:text-lg font-bold text-[#16150F] dark:text-[#F2F0ED]">
                    {t("skills.cert1.title")}
                  </h5>
                  <p className="mt-1 text-xs sm:text-sm text-[#6B6862] dark:text-[#8A8A8F]">
                    {t("skills.cert1.issuer")}
                  </p>
                </div>

                <div
                  onClick={() => setIsCertLightboxOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setIsCertLightboxOpen(true);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={t("skills.cert1.ariaLabel")}
                  className="group relative w-full aspect-[4/3] overflow-hidden rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#0B0B0C] p-1.5 cursor-pointer transition-all hover:border-[#C2410C]/40 dark:hover:border-[#FF6B00]/40 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                >
                  <div className="relative w-full h-full overflow-hidden rounded bg-white dark:bg-[#101010] flex items-center justify-center">
                    {!claudeImageError && (
                      <Image
                        src={claudeImgSrc}
                        alt={t("skills.cert1.ariaLabel")}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className={`object-contain transition-opacity duration-300 ${
                          claudeImageLoaded ? "opacity-100" : "opacity-0"
                        }`}
                        onLoad={() => setClaudeImageLoaded(true)}
                        onError={() => setClaudeImageError(true)}
                      />
                    )}
                    {(!claudeImageLoaded || claudeImageError) && (
                      <div className="flex flex-col items-center justify-center p-4 text-center">
                        <span className="text-xs font-medium text-[#6B6862] dark:text-[#8A8A8F]">
                          {t("skills.cert1.fallback")}
                        </span>
                      </div>
                    )}
                    {claudeImageLoaded && !claudeImageError && (
                      <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <span className="flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-xs font-semibold text-white">
                          <Maximize2 className="h-3.5 w-3.5" />
                          <span>{t("skills.cert1.viewLabel")}</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {isCertLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCertLightboxOpen(false)}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 p-4 md:p-10 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl w-full flex flex-col items-center justify-center rounded-2xl overflow-hidden bg-white dark:bg-[#141416] border border-black/15 dark:border-white/15 p-3 sm:p-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsCertLightboxOpen(false)}
                className="absolute top-3 right-3 z-20 rounded-full bg-black/75 p-2.5 text-white hover:bg-[#FF6B00] hover:text-[#080808] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                aria-label={t("skills.closeModal")}
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative w-full aspect-[4/3] max-h-[75vh] overflow-hidden rounded-lg bg-[#FAF8F5] dark:bg-[#0B0B0C] flex items-center justify-center">
                {!claudeImageError ? (
                  <Image
                    src={claudeImgSrc}
                    alt={t("skills.cert1.ariaLabel")}
                    fill
                    className="object-contain"
                    sizes="90vw"
                    priority
                  />
                ) : (
                  <p className="text-sm text-[#6B6862] dark:text-[#8A8A8F]">
                    {t("skills.cert1.fallback")}
                  </p>
                )}
              </div>
              <p className="mt-3 text-xs sm:text-sm font-medium text-[#52504A] dark:text-[#A1A1AA] text-center">
                {t("skills.cert1.title")} — {t("skills.cert1.issuedBy")}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
