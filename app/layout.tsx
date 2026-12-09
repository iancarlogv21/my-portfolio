// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import ImageGuard from "@/components/ImageGuard";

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
  "Ian Carlo G. Ventura is a full-stack web developer from the Philippines who builds complete web apps end to end with Next.js, TypeScript and Supabase.";

// Structured data: tells Google (and AI search) who this site is about, for a richer search result
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ianventura.com/#ian",
      name: "Ian Carlo G. Ventura",
      alternateName: "Ian Carlo Ventura",
      url: "https://ianventura.com",
      image: "https://ianventura.com/profile-icon.png",
      jobTitle: "Full-Stack Web Developer",
      address: { "@type": "PostalAddress", addressRegion: "Pampanga", addressCountry: "PH" },
      knowsAbout: ["Next.js", "React", "TypeScript", "Supabase", "Laravel", "Python", "Tailwind CSS", "Full-stack web development"],
      // Profiles that belong to the same person. Read by search engines only (not shown on the page),
      // so a search for the name can bring them up together.
      sameAs: [
        "https://github.com/iancarlogv21",
        "https://www.linkedin.com/in/ian-carlo-ventura-18b8a6296/",
        "https://www.facebook.com/Iaaaaaannnnn",
        "https://www.instagram.com/ianarchivesss/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://ianventura.com/#site",
      url: "https://ianventura.com",
      name: "Ian Carlo G. Ventura",
      author: { "@id": "https://ianventura.com/#ian" },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  // Official address: lets link previews and the canonical URL use ianventura.com
  metadataBase: new URL("https://ianventura.com"),
  title: "Ian Carlo G. Ventura — Full-Stack Web Developer",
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
        <script
          type="application/ld+json"
          // Escaping "<" keeps the JSON from ever closing the script tag early
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
        />
        {children}
        {/* Photos are view-only: no right-click / long-press save or open, no dragging out */}
        <ImageGuard />
        {/* Real-visitor performance metrics (Vercel Speed Insights) */}
        <SpeedInsights />
        {/* Visitor analytics (Vercel Web Analytics): visits, countries, referrers */}
        <Analytics />
      </body>
    </html>
  );
}