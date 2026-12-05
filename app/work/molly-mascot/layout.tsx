import type { Metadata } from "next";

const title = "Molly — A Mascot System for Gyandhara | Adarsh Srivastav";
const description =
  "How a single mascot brief became a four-persona brand character system and AI video host ecosystem for Gyandhara.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/work/molly-mascot",
  },
  openGraph: {
    title,
    description,
    url: "/work/molly-mascot",
    siteName: "Adarsh Srivastav Portfolio",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "/images/work/molly-mascot/molly-character-sheet.webp",
        width: 1024,
        height: 576,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/work/molly-mascot/molly-character-sheet.webp"],
  },
};

export default function MollyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
