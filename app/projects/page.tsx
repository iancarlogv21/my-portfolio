// app/projects/page.tsx
// Its own address for search results and sharing: the portfolio with the Projects panel open.
import type { Metadata } from "next";
import PortfolioPage from "@/components/PortfolioPage";

const title = "Projects — Ian Carlo G. Ventura";
const description = "Web apps, mobile apps and designs built by Ian Carlo G. Ventura, a full-stack web developer from the Philippines.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { type: "website", siteName: "Ian Carlo G. Ventura", locale: "en_US", title, description, url: "/projects", images: ["/opengraph-image"] },
};

export default function Page() {
  return <PortfolioPage initialSection="projects" />;
}
