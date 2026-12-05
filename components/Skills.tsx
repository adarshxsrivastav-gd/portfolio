"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Maximize2 } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface ToolCategory {
  title: string;
  items: { name: string; icon?: string; darkIcon?: string; invertOnDark?: boolean }[];
}

const TOOL_CATEGORIES: ToolCategory[] = [
  {
    title: "Design & Branding",
    items: [
      { name: "Adobe Photoshop", icon: "/icons/adobephotoshop.svg", invertOnDark: true },
      { name: "Adobe Illustrator", icon: "/icons/adobeillustrator.svg", invertOnDark: true },
      { name: "CorelDRAW", icon: "/icons/coreldraw.svg", invertOnDark: true },
      { name: "Adobe InDesign", icon: "/icons/adobeindesign.svg", invertOnDark: true },
      { name: "Canva", icon: "/icons/canva.svg", invertOnDark: true },
      { name: "Figma", icon: "/icons/figma.svg", invertOnDark: true },
    ],
  },
  {
    title: "Video & Motion",
    items: [
      { name: "Premiere Pro", icon: "/icons/adobepremierepro.svg", invertOnDark: true },
      { name: "After Effects", icon: "/icons/adobeaftereffects.svg", invertOnDark: true },
      { name: "Storyboarding & Scripting" },
      { name: "2D Motion Design" },
    ],
  },
  {
    title: "AI Films & Advertising",
    items: [
      { name: "Higgsfield AI", icon: "/icons/higgsfield-light.svg", darkIcon: "/icons/higgsfield-dark.svg" },
      { name: "Google Veo & Flow", icon: "/icons/google.svg" },
      { name: "Adobe Firefly", icon: "/icons/adobecreativecloud.svg", invertOnDark: true },
      { name: "LoveArt" },
      { name: "Google Pomelli", icon: "/icons/google.svg" },
    ],
  },
  {
    title: "Creative Automation",
    items: [
      { name: "Photoshop & Illustrator Scripting" },
      { name: "Premiere & After Effects Pipelines" },
      { name: "CorelDRAW Batch & Template Flows" },
      { name: "Canva Brand Scale Systems" },
    ],
  },
  {
    title: "Research & Strategy",
    items: [
      { name: "Gemini", icon: "/icons/gemini.svg" },
      { name: "Claude", icon: "/icons/claude.svg" },
      { name: "ChatGPT", icon: "/icons/openai.svg", invertOnDark: true },
      { name: "NotebookLM", icon: "/icons/notebooklm.svg", invertOnDark: true },
    ],
  },
  {
    title: "AI-Assisted Development",
    items: [
      { name: "Google Antigravity", icon: "/icons/antigravity.svg" },
      { name: "Creative Tech Direction" },
      { name: "Rapid Brand Prototyping" },
    ],
  },
];

export default function Skills() {
  const { t } = useLanguage();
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
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCertLightboxOpen]);

  return (
    <section
      id="skills"
      className="relative z-10 bg-[#FAF8F5] dark:bg-[#080808] px-6 sm:px-8 py-24 md:py-28 text-[#16150F] dark:text-[#F5F5F7] md:px-24 border-b border-black/[0.08] dark:border-white/[0.10] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
            Capabilities &amp; Tool Stack
          </p>
          <h3 className="text-3xl font-bold tracking-tight md:text-5xl text-[#16150F] dark:text-[#F5F5F7]">
            Professional tool{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              stack
            </span>
            .
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Categorized Capabilities (zero arbitrary percentages) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TOOL_CATEGORIES.map((category, idx) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05, duration: 0.45 }}
                className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6"
              >
                <h4 className="text-base font-bold text-[#16150F] dark:text-[#F5F5F7] mb-4">
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((tool) => (
                    <span
                      key={tool.name}
                      className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#202024] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#16150F] dark:text-[#F5F5F7]"
                    >
                      {tool.icon && tool.darkIcon ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={tool.icon}
                            alt=""
                            aria-hidden="true"
                            className="h-3.5 w-3.5 object-contain dark:hidden"
                          />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={tool.darkIcon}
                            alt=""
                            aria-hidden="true"
                            className="hidden h-3.5 w-3.5 object-contain dark:block rounded-[3px]"
                          />
                        </>
                      ) : tool.icon ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={tool.icon}
                          alt=""
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 object-contain ${
                            tool.invertOnDark ? "dark:invert dark:brightness-125" : ""
                          }`}
                        />
                      ) : null}
                      <span>{tool.name}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Soft Skills, Languages, Certifications */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6">
              <h4 className="mb-4 text-base font-bold text-[#16150F] dark:text-[#F5F5F7]">
                {t("skills.softSkills")}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#202024] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#16150F] dark:text-[#F5F5F7]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <h4 className="mt-6 mb-3 text-base font-bold text-[#16150F] dark:text-[#F5F5F7]">
                {t("skills.languages")}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#202024] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#16150F] dark:text-[#F5F5F7]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Certification: Claude 101 */}
            <div className="rounded-2xl border border-black/[0.08] dark:border-white/[0.10] bg-white dark:bg-[#101010] p-6 flex flex-col justify-between space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-1">
                  {t("skills.certifications")}
                </p>
                <h5 className="text-lg font-bold text-[#16150F] dark:text-[#F5F5F7]">
                  {t("skills.cert1.title")}
                </h5>
                <p className="mt-1 text-sm text-[#52504A] dark:text-[#A1A1AA]">
                  {t("skills.cert1.issuer")}
                </p>
                <p className="mt-2 text-sm text-[#52504A] dark:text-[#A1A1AA]">
                  {t("skills.cert1.body")}
                </p>
              </div>

              <div className="pt-1">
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
                  className="group relative w-full aspect-[4/3] overflow-hidden rounded-xl border border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#080808] p-1.5 cursor-pointer transition-all hover:border-[#C2410C]/40 dark:hover:border-[#FF6B00]/40 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                >
                  <div className="relative w-full h-full overflow-hidden rounded-lg bg-white dark:bg-[#101010] flex items-center justify-center">
                    {!claudeImageError && (
                      <Image
                        src={claudeImgSrc}
                        alt={t("skills.cert1.ariaLabel")}
                        fill
                        loading="lazy"
                        className={`object-cover object-top transition-transform duration-300 group-hover:scale-105 ${
                          claudeImageLoaded ? "opacity-100" : "opacity-0"
                        }`}
                        onError={() => setClaudeImageError(true)}
                        onLoad={() => setClaudeImageLoaded(true)}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                      />
                    )}

                    {(!claudeImageLoaded || claudeImageError) && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center select-none bg-[#FAF8F5] dark:bg-[#101010]">
                        <span className="text-xs sm:text-sm font-medium text-[#52504A] dark:text-[#A1A1AA]">
                          {t("skills.cert1.fallback")}
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 rounded-lg">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-white bg-black/75 px-3 py-1.5 rounded-full border border-white/10">
                        <Maximize2 className="h-3.5 w-3.5 text-[#FF6B00]" />
                        <span>{t("skills.cert1.viewLabel")}</span>
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-xs text-[#52504A] dark:text-[#A1A1AA]">
                  {t("skills.cert1.issuedBy")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isCertLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCertLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-sm cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-[90vw] overflow-hidden rounded-xl border border-white/10 bg-[#101010] p-2 sm:p-4 text-white shadow-2xl cursor-default"
            >
              <button
                type="button"
                onClick={() => setIsCertLightboxOpen(false)}
                className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2 text-white transition-colors hover:bg-black"
                aria-label={t("skills.closeModal")}
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] w-[85vw] max-w-[800px] h-auto overflow-hidden rounded-lg bg-[#080808]">
                {!claudeImageError ? (
                  <Image
                    src={claudeImgSrc}
                    alt={t("skills.cert1.ariaLabel")}
                    fill
                    className="object-contain"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-[#A1A1AA]">
                    <p className="text-base font-semibold text-white mb-2">
                      {t("skills.cert1.title")}
                    </p>
                    <p className="text-sm">{t("skills.cert1.issuer")}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
