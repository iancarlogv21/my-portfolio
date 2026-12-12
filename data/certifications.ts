// data/certifications.ts
// Single source for every certificate shown on the site.

export type CertLogo = "harvard" | "google" | "ibm" | "cisco" | "simplilearn";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  /** Short issuer name for the seal ring and the fine print, e.g. "IBM SkillsBuild". */
  short: string;
  /** Month and year it was issued, e.g. "Oct 2026". */
  issued: string;
  /** The certificate PDF in /public/certificates; clicking the card opens it. */
  pdf?: string;
  /** Online verification page (Credly, Credential.net, ...). Opened when there is no PDF. */
  link: string;
  logo: CertLogo;
  isNew?: boolean;
  /** A few words for the timeline, e.g. "Cloud Computing". */
  nick: string;
};

/** Always shown first, as the large featured card. */
export const featuredCert: Certification & { serial: string; course: string } = {
  id: "cs50p",
  nick: "CS50P",
  title: "CS50's Introduction to Programming with Python",
  issuer: "Harvard University",
  short: "Harvard CS50",
  issued: "Aug 2026",
  course: "CS50P",
  serial: "276E5090",
  // Opens Harvard's own PDF of the certificate
  link: "https://cs50.harvard.edu/certificates/276e5090-9e13-4260-9254-7a75c9918224",
  logo: "harvard",
};

const jsEssentials: Certification = {
  id: "javascript-essentials-1",
  nick: "JavaScript 1",
  title: "JavaScript Essentials 1",
  issuer: "Cisco Networking Academy",
  short: "Cisco · JS Institute",
  issued: "Dec 2026",
  pdf: "/certificates/cisco-javascript-essentials-1.pdf",
  link: "/certificates/cisco-javascript-essentials-1.pdf",
  logo: "cisco",
  isNew: true,
};

const cloud: Certification = {
  id: "cloud-computing",
  nick: "Cloud Computing",
  title: "Cloud Computing Fundamentals",
  issuer: "IBM SkillsBuild",
  short: "IBM SkillsBuild",
  issued: "Oct 2026",
  pdf: "/certificates/ibm-cloud-computing-fundamentals.pdf",
  link: "https://www.credly.com/badges/e1162902-3325-4e87-8221-3f2e3354845c",
  logo: "ibm",
};

const cybersecurity: Certification = {
  id: "cybersecurity",
  nick: "Cybersecurity",
  title: "Cybersecurity Fundamentals",
  issuer: "IBM SkillsBuild",
  short: "IBM SkillsBuild",
  issued: "Jun 2026",
  pdf: "/certificates/ibm-cybersecurity-fundamentals.pdf",
  link: "https://www.credly.com/badges/e6a4c68e-6997-4780-ac57-6c754c74a83b",
  logo: "ibm",
};

const itFundamentals: Certification = {
  id: "it-fundamentals",
  nick: "IT Fundamentals",
  title: "Information Technology Fundamentals",
  issuer: "IBM SkillsBuild",
  short: "IBM SkillsBuild",
  issued: "Aug 2026",
  pdf: "/certificates/ibm-it-fundamentals.pdf",
  link: "https://www.credly.com/badges/5c32394f-3801-4b16-bcb7-81152ca0248f",
  logo: "ibm",
};

const genAI: Certification = {
  id: "gen-ai",
  nick: "Generative AI",
  title: "Getting Started with Generative AI",
  issuer: "IBM SkillsBuild",
  short: "IBM SkillsBuild",
  issued: "Aug 2026",
  pdf: "/certificates/ibm-getting-started-with-generative-ai.pdf",
  link: "https://www.credly.com/go/j343J1AA",
  logo: "ibm",
};

const googleAnalytics: Certification = {
  id: "google-analytics",
  nick: "Google Analytics",
  title: "Google Analytics Certification",
  issuer: "Google",
  short: "Google",
  issued: "Aug 2026",
  // Issued Aug 23, 2026. No PDF yet: opens the online credential
  link: "https://www.credential.net/920fee44-2935-4275-85b9-fe2ca2034a02#acc.rlJdPYFQ",
  logo: "google",
};

const dataFundamentals: Certification = {
  id: "data-fundamentals",
  nick: "Data Fundamentals",
  title: "Data Fundamentals",
  issuer: "IBM SkillsBuild",
  short: "IBM SkillsBuild",
  issued: "May 2025",
  pdf: "/certificates/ibm-data-fundamentals.pdf",
  link: "https://www.credly.com/badges/77434a96-2c22-43ec-9df0-305c317c3d9a",
  logo: "ibm",
};

const mongodb: Certification = {
  id: "intro-mongodb",
  nick: "MongoDB",
  title: "Introduction to MongoDB",
  issuer: "Simplilearn SkillUp",
  short: "Simplilearn",
  // Issued Dec 12, 2026. Certificate code 11154703
  issued: "Dec 2026",
  pdf: "/certificates/simplilearn-introduction-to-mongodb.pdf",
  link: "/certificates/simplilearn-introduction-to-mongodb.pdf",
  logo: "simplilearn",
  isNew: true,
};

/** The three shown on the home page under the featured card. */
export const highlightedCerts: Certification[] = [jsEssentials, cloud, genAI];

/** Grouped list for the "all certifications" view. */
/** `featured`: the category also holds the large CS50 card (counted, shown above its grid). */
export const certCategories: { name: string; certs: Certification[]; featured?: boolean }[] = [
  { name: "Programming & IT", certs: [jsEssentials, itFundamentals], featured: true },
  { name: "Cloud & Security", certs: [cloud, cybersecurity] },
  { name: "Data, Analytics & AI", certs: [mongodb, genAI, googleAnalytics, dataFundamentals] },
];

export const totalCerts =
  1 + certCategories.reduce((sum, c) => sum + c.certs.length, 0);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Every certificate, grouped by when it was issued and oldest first, for the timeline.
 *  A certificate with only a year (no month) goes after that year's dated ones. */
export function certTimeline(): { issued: string; yearOnly: boolean; certs: Certification[] }[] {
  const all = [featuredCert, ...certCategories.flatMap((c) => c.certs)];
  const order = (issued: string) => {
    const [a, b] = issued.split(" ");
    return b ? Number(b) * 12 + MONTHS.indexOf(a) : Number(a) * 12 + 12;
  };
  const groups = new Map<string, Certification[]>();
  for (const cert of [...all].sort((x, y) => order(x.issued) - order(y.issued))) {
    groups.set(cert.issued, [...(groups.get(cert.issued) ?? []), cert]);
  }
  return [...groups].map(([issued, certs]) => ({ issued, yearOnly: !issued.includes(" "), certs }));
}
