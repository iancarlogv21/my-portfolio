// app/sitemap.ts
// Tells search engines which pages to index (served at /sitemap.xml).
// The section pages give Google real pages it can list under the site (sitelinks).
import type { MetadataRoute } from "next";

const SECTIONS = ["projects", "certifications", "stack", "experience", "recommendations", "blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: "https://ianventura.com", lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...SECTIONS.map((s) => ({
      url: `https://ianventura.com/${s}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
