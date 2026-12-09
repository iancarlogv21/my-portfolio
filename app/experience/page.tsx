// app/experience/page.tsx
// Its own address for search results and sharing: the portfolio with the Experience panel open.
import type { Metadata } from "next";
import PortfolioPage from "@/components/PortfolioPage";

const title = "Experience — Ian Carlo G. Ventura";
const description = "Work experience of Ian Carlo G. Ventura, a full-stack web developer from the Philippines.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/experience" },
  openGraph: { type: "website", siteName: "Ian Carlo G. Ventura", locale: "en_US", title, description, url: "/experience", images: ["/opengraph-image"] },
};

export default function Page() {
  return <PortfolioPage initialSection="experience" />;
}
