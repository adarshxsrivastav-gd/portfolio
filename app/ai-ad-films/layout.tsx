import type { Metadata } from "next";

const title = "AI Films & Ads | Adarsh Srivastav";
const description =
  "9 ad films and campaigns made with AI, from script to final cut, for FMCG, healthcare, and consumer brands.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/ai-ad-films",
  },
  openGraph: {
    title,
    description,
    url: "/ai-ad-films",
    siteName: "Adarsh Srivastav Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export default function AiAdFilmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
