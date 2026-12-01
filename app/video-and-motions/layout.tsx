import type { Metadata } from "next";

const title = "Edited Films & Motion | Adarsh Srivastav";
const description =
  "Brand films, reels, trailers and motion work, shot and edited by hand by Adarsh Srivastav.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/video-and-motions",
  },
  openGraph: {
    title,
    description,
    url: "/video-and-motions",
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

export default function VideoAndMotionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

