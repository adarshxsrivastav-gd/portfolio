import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider, LanguageContentWrapper } from "@/components/LanguageProvider";
import { HeaderActions } from "@/components/HeaderActions";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-devanagari",
});

const siteUrl = "https://adarshsrivastav.in";
const siteTitle = "Adarsh Srivastav | Multidisciplinary Creative & Marketing Professional";
const siteDescription =
  "Multidisciplinary Creative & Marketing Professional (~2 yrs 7 mos experience) combining marketing strategy, creative leadership, brand communication, and AI innovation.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Adarsh Srivastav",
    "Multidisciplinary Creative and Marketing Professional",
    "Marketing Strategy",
    "Creative Leadership",
    "AI Innovation",
    "Brand Communication",
    "Creative Production",
    "Creative Workflow Automation",
    "Marketing Manager Lucknow",
  ],
  verification: {
    google: "a2bo5Tfocvn6Y5-rIBFKUpPJ1XAKpsAqHeJ-iZaSS80",
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Adarsh Srivastav Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Adarsh Srivastav",
  jobTitle: "Senior Executive – Graphic Designer",
  description: siteDescription,
  url: siteUrl,
  email: "adarshxsrivastav@gmail.com",
  knowsAbout: [
    "Marketing Strategy",
    "Creative Leadership",
    "Brand Communication",
    "AI Innovation",
    "Creative Production",
    "Creative Workflow Automation",
    "AI-Assisted Web Development",
    "AI Filmmaking",
    "Graphic Design",
    "Video Editing",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lucknow",
    addressRegion: "Uttar Pradesh",
    addressCountry: "India",
  },
  sameAs: [
    "https://www.linkedin.com/in/adarsh-srivastav-3947b3201",
    "https://www.behance.net/adarshsrivastav",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${notoSansDevanagari.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased transition-colors duration-300 bg-[#FAF8F5] dark:bg-[#080808] text-[#16150F] dark:text-[#F5F5F7]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <MotionConfig reducedMotion="user">
              <HeaderActions />
              <LanguageContentWrapper>{children}</LanguageContentWrapper>
            </MotionConfig>
          </ThemeProvider>
        </LanguageProvider>
        {process.env.NODE_ENV === "production" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
