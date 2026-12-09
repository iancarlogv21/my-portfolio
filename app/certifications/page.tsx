// app/certifications/page.tsx
// Its own address for search results and sharing: the portfolio with the Certifications panel open.
import type { Metadata } from "next";
import PortfolioPage from "@/components/PortfolioPage";

const title = "Certifications — Ian Carlo G. Ventura";
const description = "Certificates earned by Ian Carlo G. Ventura, including Harvard's CS50.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/certifications" },
  openGraph: { type: "website", siteName: "Ian Carlo G. Ventura", locale: "en_US", title, description, url: "/certifications", images: ["/opengraph-image"] },
};

export default function Page() {
  return <PortfolioPage initialSection="certifications" />;
}
