import React from "react"
import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Andhra Pradesh Virtual Tourism | AR & VR Experiences",
  description:
    "Explore the timeless beauty of Andhra Pradesh through immersive AR and VR experiences. Visit ancient temples, lush valleys, and stunning coastlines from anywhere in the world.",
  keywords: [
    "Andhra Pradesh",
    "tourism",
    "AR",
    "VR",
    "virtual tourism",
    "WebXR",
    "immersive",
    "temples",
    "Tirupati",
    "Araku Valley",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0a0c14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
