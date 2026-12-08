// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import ImageGuard from "@/components/ImageGuard";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Serif for quotes (recommendations)
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_DESCRIPTION =
  "Full-stack development and software engineering portfolio highlighting real-world applications and technical implementations.";

export const metadata: Metadata = {
  // Official address: lets link previews and the canonical URL use ianventura.com
  metadataBase: new URL("https://ianventura.com"),
  title: "Ian Carlo - Web Developer",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Ian Carlo G. Ventura",
    title: "Ian Carlo G. Ventura — Full-Stack Web Developer",
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ian Carlo G. Ventura — Full-Stack Web Developer",
    description: SITE_DESCRIPTION,
  },
  icons: {
    // Same black-and-white profile photo as the hero, cropped to the head
    icon: [
      { url: "/profile-icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/profile-icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/profile-icon-48.png",
    apple: "/profile-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {children}
        {/* Photos are view-only: no right-click / long-press save or open, no dragging out */}
        <ImageGuard />
        <SmoothScroll />
        {/* Real-visitor performance metrics (Vercel Speed Insights) */}
        <SpeedInsights />
        {/* Visitor analytics (Vercel Web Analytics): visits, countries, referrers */}
        <Analytics />
      </body>
    </html>
  );
}