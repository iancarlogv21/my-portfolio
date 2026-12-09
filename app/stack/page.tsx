// app/stack/page.tsx
// Its own address for search results and sharing: the portfolio with the Stack panel open.
import type { Metadata } from "next";
import PortfolioPage from "@/components/PortfolioPage";

const title = "Stack — Ian Carlo G. Ventura";
const description = "The languages, frameworks and tools Ian Carlo G. Ventura uses to build web apps.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/stack" },
  openGraph: { type: "website", siteName: "Ian Carlo G. Ventura", locale: "en_US", title, description, url: "/stack", images: ["/opengraph-image"] },
};

export default function Page() {
  return <PortfolioPage initialSection="tech-stack" />;
}
