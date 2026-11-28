import type { Metadata } from "next";
import { profile } from "@/data/profile";
import {
  Geist,
  Geist_Mono,
  Instrument_Serif,
} from "next/font/google";

import { siteConfig } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: siteConfig.title,

  description: siteConfig.description,

  keywords: [
    profile.name,
    profile.role,
    "Software Engineer",
    "Backend Developer",
    "Distributed Systems",
    "Node.js",
    "TypeScript",
    "React",
    "Next.js",
    "System Design",
  ],

  authors: [{ name: profile.name }],

  creator: profile.name,

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: `${profile.name} Portfolio`,
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}