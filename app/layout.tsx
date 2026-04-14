import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SurFast Video Downloader – Download 8K Videos from 1,000+ Websites",
  description:
    "Download videos, audio, thumbnails, and subtitles from YouTube, TikTok, Instagram, Twitch, Facebook, X, and over 1,000 other popular websites in just one click. Simple, secure, and built for the best downloading experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
