// data/certifications.ts
// Single source for every certificate shown on the site.

export type CertLogo = "harvard" | "google" | "ibm";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  /** Shown on the card footer, e.g. where it's verified. */
  platform: string;
  link: string;
  logo: CertLogo;
  isNew?: boolean;
};

/** Always shown first, as the large featured card. */
export const featuredCert: Certification & { serial: string; course: string } = {
  id: "cs50p",
  title: "CS50's Introduction to Programming with Python",
  issuer: "Harvard University",
  course: "CS50P",
  serial: "276E5090",
  platform: "cs50.harvard.edu",
  link: "https://cs50.harvard.edu/certificates/276e5090-9e13-4260-9254-7a75c9918224",
  logo: "harvard",
};

const cloud: Certification = {
  id: "cloud-computing",
  title: "Cloud Computing Fundamentals",
  issuer: "IBM SkillsBuild",
  platform: "Credly",
  link: "https://www.credly.com/badges/e1162902-3325-4e87-8221-3f2e3354845c/public_url",
  logo: "ibm",
  isNew: true,
};

const cybersecurity: Certification = {
  id: "cybersecurity",
  title: "Cybersecurity Fundamentals",
  issuer: "IBM SkillsBuild",
  platform: "Credly",
  link: "https://www.credly.com/badges/e6a4c68e-6997-4780-ac57-6c754c74a83b",
  logo: "ibm",
};

const itFundamentals: Certification = {
  id: "it-fundamentals",
  title: "Information Technology Fundamentals",
  issuer: "IBM SkillsBuild",
  platform: "Credly",
  link: "https://www.credly.com/badges/5c32394f-3801-4b16-bcb7-81152ca0248f",
  logo: "ibm",
};

const genAI: Certification = {
  id: "gen-ai",
  title: "Getting Started with Generative AI",
  issuer: "IBM SkillsBuild",
  platform: "Credly",
  link: "https://www.credly.com/badges/1bf10f7d-3607-43f5-a5ef-3b5d843e701a",
  logo: "ibm",
};

const googleAnalytics: Certification = {
  id: "google-analytics",
  title: "Google Analytics Certification",
  issuer: "Google",
  platform: "Credential.net",
  link: "https://www.credential.net/920fee44-2935-4275-85b9-fe2ca2034a02#acc.rlJdPYFQ",
  logo: "google",
};

const dataFundamentals: Certification = {
  id: "data-fundamentals",
  title: "Data Fundamentals",
  issuer: "IBM SkillsBuild",
  platform: "Credly",
  link: "https://www.credly.com/badges/77434a96-2c22-43ec-9df0-305c317c3d9a",
  logo: "ibm",
};

/** The three shown on the home page under the featured card. */
export const highlightedCerts: Certification[] = [cloud, genAI, googleAnalytics];

/** Grouped list for the "all certifications" view. */
export const certCategories: { name: string; certs: Certification[] }[] = [
  { name: "Cloud & Security", certs: [cloud, cybersecurity, itFundamentals] },
  { name: "Data, Analytics & AI", certs: [genAI, googleAnalytics, dataFundamentals] },
];

export const totalCerts =
  1 + certCategories.reduce((sum, c) => sum + c.certs.length, 0);
