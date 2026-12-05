"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

interface ToolkitItem {
  id: string;
  name: string;
  descKey:
    | "ai.gemini.desc"
    | "ai.chatgpt.desc"
    | "ai.claude.desc"
    | "ai.antigravity.desc"
    | "ai.notebooklm.desc"
    | "ai.loveart.desc"
    | "ai.googleflow.desc"
    | "ai.pomelli.desc"
    | "ai.higgsfield.desc";
  iconLight?: string;
  iconDark?: string;
  invertOnDark?: boolean;
  monogram?: string;
}

const TOOL_DESCRIPTIONS: Record<ToolkitItem["descKey"], { en: string; hi: string }> = {
  "ai.higgsfield.desc": {
    en: "AI cinematography, dynamic camera motion & ad film visuals",
    hi: "AI सिनेमैटोग्राफ़ी, कैमरा मोशन और ऐड फ़िल्म विज़ुअल्स",
  },
  "ai.gemini.desc": {
    en: "Research, strategic ideation & multimodal creative synthesis",
    hi: "रिसर्च, स्ट्रैटेजिक आइडियाज़ और मल्टीमोडल क्रिएटिव सिंथेसिस",
  },
  "ai.chatgpt.desc": {
    en: "Copywriting, concepting & narrative scripting",
    hi: "कॉपीराइटिंग, कॉन्सेप्टिंग और स्क्रिप्टिंग",
  },
  "ai.claude.desc": {
    en: "Strategic critique, structured reasoning & workflow design",
    hi: "स्ट्रैटेजिक विश्लेषण और क्रिएटिव वर्कफ़्लो डिज़ाइन",
  },
  "ai.antigravity.desc": {
    en: "AI-assisted web development powering adarshsrivastav.in",
    hi: "AI-असिस्टेड वेब डेवलपमेंट — adarshsrivastav.in का निर्माण",
  },
  "ai.notebooklm.desc": {
    en: "Structuring campaign research, briefs & reference notes",
    hi: "कैंपेन रिसर्च, ब्रीफ्स और प्रोजेक्ट नोट्स ऑर्गेनाइज़ करना",
  },
  "ai.loveart.desc": {
    en: "AI visual concepting & art-directed imagery",
    hi: "विज़ुअल कॉन्सेप्ट्स के लिए AI इमेज जनरेशन",
  },
  "ai.googleflow.desc": {
    en: "AI filmmaking sequences, scene continuity & creative pipelines",
    hi: "AI फ़िल्ममेकिंग सीक्वेंस और क्रिएटिव पाइपलाइन्स",
  },
  "ai.pomelli.desc": {
    en: "On-brand visual campaign variation & identity exploration",
    hi: "ब्रांड एसेट वेरिएशन और विज़ुअल आइडेंटिटी एक्सप्लोरेशन",
  },
};

const AI_TOOLS: ToolkitItem[] = [
  {
    id: "higgsfield",
    name: "Higgsfield AI",
    descKey: "ai.higgsfield.desc",
    iconLight: "/icons/higgsfield-light.svg",
    iconDark: "/icons/higgsfield-dark.svg",
  },
  {
    id: "gemini",
    name: "Gemini",
    descKey: "ai.gemini.desc",
    iconLight: "/icons/gemini.svg",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    descKey: "ai.chatgpt.desc",
    iconLight: "/icons/openai.svg",
    invertOnDark: true,
  },
  {
    id: "claude",
    name: "Claude",
    descKey: "ai.claude.desc",
    iconLight: "/icons/claude.svg",
  },
  {
    id: "antigravity",
    name: "Google Antigravity",
    descKey: "ai.antigravity.desc",
    iconLight: "/icons/antigravity.svg",
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    descKey: "ai.notebooklm.desc",
    iconLight: "/icons/notebooklm.svg",
    invertOnDark: true,
  },
  {
    id: "google-flow",
    name: "Google Flow",
    descKey: "ai.googleflow.desc",
    iconLight: "/icons/google.svg",
  },
  {
    id: "google-pomelli",
    name: "Google Pomelli",
    descKey: "ai.pomelli.desc",
    iconLight: "/icons/google.svg",
  },
  {
    id: "loveart",
    name: "LoveArt",
    descKey: "ai.loveart.desc",
    monogram: "LA",
  },
];

export default function AIToolkit() {
  const { lang } = useLanguage();
  const marqueeTools = [...AI_TOOLS, ...AI_TOOLS];

  return (
    <section
      id="ai-toolkit"
      className="relative z-10 min-h-[280px] bg-[#FAF8F5] transition-colors duration-300 dark:bg-[#080808] py-20 text-[#16150F] dark:text-[#F5F5F7] overflow-hidden border-b border-black/[0.08] dark:border-white/[0.10]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-24 mb-10 md:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#C2410C] dark:text-[#FF6B00] mb-2">
            AI Stack &amp; Intelligent Direction
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight md:text-5xl text-[#16150F] dark:text-[#F5F5F7]">
            AI Toolkit &amp;{" "}
            <span className="font-serif-italic font-normal text-[#C2410C] dark:text-[#FF6B00]">
              creative stack
            </span>
            .
          </h3>
        </motion.div>
      </div>

      {/* Interactive Endless Marquee Container */}
      <div className="relative w-full overflow-hidden py-2 sm:py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 md:w-28 bg-gradient-to-r from-[#FAF8F5] dark:from-[#080808] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 md:w-28 bg-gradient-to-l from-[#FAF8F5] dark:from-[#080808] to-transparent z-20" />

        <div className="animate-marquee-toolkit flex items-stretch gap-3 sm:gap-4 select-none touch-pan-y w-max pl-4 sm:pl-8 relative flex-nowrap transform-gpu">
          {marqueeTools.map((tool, i) => {
            const isDuplicate = i >= AI_TOOLS.length;
            const desc = TOOL_DESCRIPTIONS[tool.descKey][lang];

            return (
              <div
                key={`${tool.id}-${i}`}
                aria-hidden={isDuplicate ? "true" : undefined}
                className="flex items-center gap-4 px-5 py-4 rounded-xl bg-white dark:bg-[#101010] border border-black/[0.08] dark:border-white/[0.10] hover:border-[#C2410C]/35 dark:hover:border-[#FF6B00]/35 transition-colors flex-shrink-0 w-[290px] sm:w-[320px] shadow-xs dark:shadow-none"
              >
                <div className="h-10 w-10 rounded-lg bg-[#FAF8F5] dark:bg-[#1A1A1E] border border-black/[0.08] dark:border-white/[0.10] flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {tool.iconLight && tool.iconDark ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tool.iconLight}
                        alt={tool.name}
                        className="h-5 w-5 object-contain dark:hidden"
                      />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={tool.iconDark}
                        alt={tool.name}
                        className="hidden h-6 w-6 object-contain dark:block rounded"
                      />
                    </>
                  ) : tool.iconLight ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={tool.iconLight}
                      alt={tool.name}
                      className={`h-5 w-5 object-contain ${
                        tool.invertOnDark ? "dark:invert" : ""
                      }`}
                    />
                  ) : (
                    <span className="text-xs font-bold tracking-tight text-[#16150F] dark:text-[#F5F5F7]">
                      {tool.monogram ?? tool.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm sm:text-base font-bold text-[#16150F] dark:text-[#F5F5F7] truncate">
                    {tool.name}
                  </span>
                  <span className="text-xs text-[#52504A] dark:text-[#A1A1AA] line-clamp-1 mt-0.5">
                    {desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
