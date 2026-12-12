// data/certifications.ts
// Single source for every certificate shown on the site.

export type CertLogo = "harvard" | "google" | "ibm" | "cisco";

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
};

/** Always shown first, as the large featured card. */
export const featuredCert: Certification & { serial: string; course: string } = {
  id: "cs50p",
  title: "CS50's Introduction to Programming with Python",
  issuer: "Harvard University",
  short: "Harvard CS50",
  issued: "2026",
  course: "CS50P",
  serial: "276E5090",
  // Opens Harvard's own PDF of the certificate
  link: "https://cs50.harvard.edu/certificates/276e5090-9e13-4260-9254-7a75c9918224",
  logo: "harvard",
};

const jsEssentials: Certification = {
  id: "javascript-essentials-1",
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
  title: "Google Analytics Certification",
  issuer: "Google",
  short: "Google",
  issued: "2026",
  // No PDF yet: opens the online credential
  link: "https://www.credential.net/920fee44-2935-4275-85b9-fe2ca2034a02#acc.rlJdPYFQ",
  logo: "google",
};

const dataFundamentals: Certification = {
  id: "data-fundamentals",
  title: "Data Fundamentals",
  issuer: "IBM SkillsBuild",
  short: "IBM SkillsBuild",
  issued: "May 2025",
  pdf: "/certificates/ibm-data-fundamentals.pdf",
  link: "https://www.credly.com/badges/77434a96-2c22-43ec-9df0-305c317c3d9a",
  logo: "ibm",
};

/** The three shown on the home page under the featured card. */
export const highlightedCerts: Certification[] = [jsEssentials, cloud, genAI];

/** Grouped list for the "all certifications" view. */
export const certCategories: { name: string; certs: Certification[] }[] = [
  { name: "Programming & IT", certs: [jsEssentials, itFundamentals] },
  { name: "Cloud & Security", certs: [cloud, cybersecurity] },
  { name: "Data, Analytics & AI", certs: [genAI, googleAnalytics, dataFundamentals] },
];

export const totalCerts =
  1 + certCategories.reduce((sum, c) => sum + c.certs.length, 0);
