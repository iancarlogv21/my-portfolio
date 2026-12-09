// app/blog/page.tsx
// Its own address for search results and sharing: the portfolio with the Blog panel open.
import type { Metadata } from "next";
import PortfolioPage from "@/components/PortfolioPage";

const title = "Blog — Ian Carlo G. Ventura";
const description = "Posts by Ian Carlo G. Ventura about studying IT, building real projects and AI.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", siteName: "Ian Carlo G. Ventura", locale: "en_US", title, description, url: "/blog", images: ["/opengraph-image"] },
};

export default function Page() {
  return <PortfolioPage initialSection="blogs" />;
}
