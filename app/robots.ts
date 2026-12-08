// app/robots.ts
// Search engines may index the site, but not the API routes or the owner sign-in (served at /robots.txt).
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/owner"] },
    sitemap: "https://ianventura.com/sitemap.xml",
  };
}
