import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Ad Films & Reels | Adarsh Srivastav",
  description:
    "Brand films and campaign reels made end to end with AI, from script to final cut, for Gyandhara, Better Nutrition, and Vaama Clinic.",
};

export default function AiAdFilmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

