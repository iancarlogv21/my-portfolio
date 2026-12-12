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
  "Ian Carlo G. Ventura is a full-stack web developer from Pampanga, Philippines. Bachelor of Science in Information Technology at City College of San Fernando. Into programming, strength training and running.";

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
      description: SITE_DESCRIPTION,
      // Schools (search engines read these to describe the person)
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "City College of San Fernando, Pampanga",
          address: { "@type": "PostalAddress", addressLocality: "City of San Fernando", addressRegion: "Pampanga", addressCountry: "PH" },
        },
        {
          "@type": "HighSchool",
          name: "Pampanga High School",
          description: "Senior High School",
          address: { "@type": "PostalAddress", addressRegion: "Pampanga", addressCountry: "PH" },
        },
      ],
      hasOccupation: { "@type": "Occupation", name: "Full-Stack Web Developer" },
      knowsAbout: ["Next.js", "React", "TypeScript", "Supabase", "Laravel", "Python", "Tailwind CSS", "Full-stack web development", "Programming", "Strength training", "Running"],
      // Profiles that belong to the same person. Read by search engines only (not shown on the page),
      // so a search for the name can bring them up together.
      sameAs: [
        "https://github.com/iancarlogv21",
        "https://www.linkedin.com/in/iancarloventura/",
        "https://www.facebook.com/Iaaaaaannnnn",
        "https://www.instagram.com/ianarchivesss/",
        "https://www.raket.ph/iancarlogv21",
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
  // Proves to Bing Webmaster Tools that this site is ours (Bing powers Edge, Yahoo and DuckDuckGo search)
  verification: { other: { "msvalidate.01": "C4A53E8AE31BE6A68473A1EBA3A7C55C" } },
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
    // Black-and-white profile photo on light gray, framed so the shoulders meet the edge when
    // Google (or a browser) shows it in a circle. "?v=3" makes browsers fetch it again.
    // Same photo in every size, so Chrome, Edge, Brave, Safari and Google all show the same icon.
    // Sizes are multiples of 48 (what Google asks for). New file names make browsers drop the old icon.
    icon: [
      // Not /favicon.ico: some browsers kept an old icon saved under that name (it showed
      // the Brewio cup on refresh), so the tab icon uses a name no browser has saved yet.
      // public/favicon.ico stays for tools that ask for it directly.
      { url: "/icon-ian.ico?v=3", sizes: "16x16 32x32 48x48" },
      { url: "/icon-ian-48.png?v=3", sizes: "48x48", type: "image/png" },
      { url: "/icon-ian-96.png?v=3", sizes: "96x96", type: "image/png" },
      { url: "/icon-ian-192.png?v=3", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/icon-ian.ico?v=3",
    apple: { url: "/apple-icon-ian.png?v=3", sizes: "180x180", type: "image/png" },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  // Feels like an app on phones: no pinch zoom and no zoom when a text box is tapped
  maximumScale: 1,
  userScalable: false,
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