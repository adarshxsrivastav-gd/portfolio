# Adarsh Srivastav — Portfolio 2.0 Implementation Log

## Professional Positioning
- **Name:** Adarsh Srivastav
- **Primary Title:** Multidisciplinary Creative & Marketing Professional
- **Supporting Positioning:** Marketing Strategy · Creative Leadership · AI Innovation
- **Core Pillars:** 01 Strategy (Think) · 02 Creativity (Create) · 03 Technology (Innovate) · 04 Leadership (Lead)
- **Location & Mobility:** Lucknow, UP · Open to Relocation (Assistant Manager / Manager & Strategic Creative Roles)
- **Truthfulness Guardrails:** Zero invented metrics, zero fake client testimonials, transparent AI-assisted web attribution (*"Built with AI. Directed by Me."* via Google Antigravity).

## Locked Elements Preserved
- Original cinematic portrait canvas scrubber (`ScrollyCanvas.tsx` + `public/sequence/frame_000.png`–`frame_119.png`).
- Restored downward scroll fade & translation in `Overlay.tsx` (`y: [0, 35, 70, 105]`, `opacity: [1, 0.75, 0.4, 0]`).
- Permanent `308` redirects in `next.config.ts` and `AI Films & Ads` canonical title.

## Architecture & Section Order (`app/page.tsx`)
1. Locked Cinematic Hero (`HeroSection`)
2. Warm Ivory Editorial Intro + 4 Pillars (`IntroSection`)
3. Verified Impact & Trusted Brands (`Stats` + `Brands`)
4. Selected Work Exact Sequence:
   - `01. Molly Showcase` (`/work/molly-mascot`)
   - `02. AI Films & Ads` (Continuous Right-to-Left RTL `CinematicVideoCarousel` + Cinema Mode Lightbox across all 9 real Google Drive films + `/ai-ad-films`)
   - `03. Edited Films & Motion` (`/video-and-motions`)
   - `04. Design Expertise` (7 specialized galleries)
5. Leadership & Strategic Expertise (`BeyondExecution`)
6. Professional Experience & Education (`Experience`)
7. `My Progress` — 5-Stage Capability Evolution (`MyProgress`)
8. `Creative Technology & Automation` + Tool Stack + `Higgsfield AI` (`CreativeInnovationLab`, `AIToolkit`, `Skills`)
9. About Me (`About`)
10. `Ready to build what's next?` Closing CTA & Numbered Footer (`Contact`)

## Asset Integrity & Tool Logos
- Replaced inline/placeholder SVGs (`ps.svg`, `ai.svg`, `ae.svg`, `pr.svg`, `id.svg`, `cd.svg`, broken `coreldraw.svg`, `$` path for Google Flow, 5-point star for Claude) with verified official brand vectors stored locally under `public/icons/`.
- Added `Higgsfield AI` with light (`higgsfield-light.svg`) and dark (`higgsfield-dark.svg`) official marks.
- Added exact `9:16` / `16:9` aspect metadata across all 18 real Google Drive video items (`lib/videoCatalog.ts`) so Cinema Mode preserves portrait & widescreen framing cleanly.
