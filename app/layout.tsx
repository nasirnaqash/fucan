import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fucan - Your Ultimate Sports Companion",
  description:
    "Track your favorite teams, get live scores, stats, and stay updated with the latest sports news. The complete sports platform for fans.",
  keywords: [
    "sports",
    "live scores",
    "team stats",
    "sports news",
    "football",
    "basketball",
    "soccer",
    "baseball",
    "sports tracking",
    "sports app",
  ],
  authors: [{ name: "Fucan Sports" }],
  creator: "Fucan Sports",
  publisher: "Fucan Sports",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://fucan.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Fucan - Your Ultimate Sports Companion",
    description:
      "Track your favorite teams, get live scores, stats, and stay updated with the latest sports news.",
    url: "https://fucan.app",
    siteName: "Fucan",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fucan Sports App",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fucan - Your Ultimate Sports Companion",
    description:
      "Track your favorite teams, get live scores, stats, and stay updated with the latest sports news.",
    images: ["/twitter-image.jpg"],
    creator: "@fucan_sports",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <div
          id="app-container"
          className="relative overflow-y-auto overflow-x-hidden h-screen"
        >
          <Suspense fallback={null}>{children}</Suspense>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
