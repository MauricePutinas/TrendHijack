import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TrendHijack Radar – Trends in Content für deine Nische verwandeln",
    template: "%s · TrendHijack Radar",
  },
  description:
    "TrendHijack Radar übersetzt Social-Media-Trends in verwertbare Content-Ideen, Skripte, Captions und 7-Tage-Kampagnen – maßgeschneidert auf deine Nische.",
  keywords: [
    "Social Media Trends",
    "Content Ideen",
    "Creator Tools",
    "TikTok",
    "Instagram Reels",
    "LinkedIn",
  ],
  authors: [{ name: "TrendHijack Radar" }],
  openGraph: {
    title: "TrendHijack Radar",
    description: "Verwandle Trends in Content für deine Nische.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className="dark">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
