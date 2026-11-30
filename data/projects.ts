// data/projects.ts
// Single source for every project (home section, all-projects grid, detail panel).

export type ProjectCategory =
  | "websites-apps"
  | "funnels-pages"
  | "automation-ai"
  | "console-application"
  | "design"
  | "ecommerce-posters";

export type ProjectStatus = "in-progress" | "live" | "open-source";

export type GallerySlide = {
  src: string;
  /** Module name shown on the preview, e.g. "Admin · Operations view". */
  label: string;
  /** Text shown in the browser address bar for this slide. */
  path: string;
  /** Tall full-page image: scroll down through it while the slide is shown. */
  pan?: boolean;
  /** Seconds this slide stays on screen (default 5). */
  seconds?: number;
};

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  category: ProjectCategory;
  desc: string;
  /** Screenshot. Tall full-page captures get a scroll preview. */
  src: string;
  link: string;
  /** Shown in the browser frame instead of the real address (the link itself stays the same). */
  displayUrl?: string;
  /** Optional module slideshow shown in the preview instead of `src`. */
  gallery?: GallerySlide[];
  /** What `link` points to: a live site or a code repository. */
  linkType: "live" | "repo";
  /** Optional second link to the source code. */
  repo?: string;
  status: ProjectStatus;
  /** Names from data/tech-stack.ts, shown as logos. */
  stack: string[];
  /** Shown as a large tile in the all-projects grid. */
  featured?: boolean;
  /** Optional "Problem → What I built → Result" lines for the detail panel. */
  caseStudy?: { problem: string; built: string; result: string };
}

export const projectStatusLabel: Record<ProjectStatus, string> = {
  "in-progress": "In progress",
  live: "Live",
  "open-source": "Open source",
};

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "websites-apps", label: "Websites & Apps" },
  { id: "console-application", label: "Console Apps" },
  { id: "design", label: "Design" },
];

export const portfolioItems: ProjectItem[] = [
  // Websites & Apps
  {
    id: "autoservice",
    title: "AutoService",
    tag: "Capstone",
    category: "websites-apps",
    desc: "Workshop management and analytics for independent auto repair shops: a marketing landing page plus customer, admin, and service-advisor portals. Built with Next.js, TypeScript, Tailwind CSS, and Supabase Auth.",
    // Full-page capture of the live site, so the preview can scroll
    src: "/autoservice-full.png",
    link: "https://auto-service-lemon.vercel.app/",
    displayUrl: "autoservice",
    // Module slideshow (sample data only, no real customer information)
    gallery: [
      { src: "/autoservice-full.png", label: "Landing page", path: "autoservice", pan: true, seconds: 8 },
      { src: "/autoservice/admin-operations.png", label: "Admin · Operations view", path: "autoservice/admin" },
      { src: "/autoservice/admin-bays.png", label: "Admin · Bays & slots", path: "autoservice/admin/bays" },
      { src: "/autoservice/admin-staff.png", label: "Admin · Staff & settings", path: "autoservice/admin/staff" },
      { src: "/autoservice/advisor-intake.png", label: "Service advisor · Intake & scheduling", path: "autoservice/intake" },
      { src: "/autoservice/customer-booking.png", label: "Customer · Book appointment", path: "autoservice/book" },
    ],
    linkType: "live",
    status: "in-progress",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    featured: true,
  },
  {
    id: "felms",
    title: "FELMS — Library Management System",
    tag: "Academic System",
    category: "websites-apps",
    desc: "High-performance digital catalog and circulation platform utilizing NoSQL MongoDB aggregation pipelines.",
    src: "/FELMS.png",
    link: "https://felms.onrender.com",
    linkType: "live",
    status: "live",
    stack: ["MongoDB & NoSQL", "Render"],
  },
  // Console Applications
  {
    id: "cs50p-review",
    title: "cs50p-review (CS50P Final Project)",
    tag: "Python Package",
    category: "console-application",
    desc: "A custom command-line tool and code reviewer for Python. Install via terminal with `pip install cs50p-python-reviewer-ian`, then simply type `cs50p-review` to run it.",
    src: "/cs50project.png",
    link: "https://github.com/iancarlogv21/cs50p-python-reviewer",
    displayUrl: "cs50-python-reviewer",
    linkType: "repo",
    status: "open-source",
    stack: ["Python", "GitHub"],
  },
  // Design (UI/UX). Almost Heaven is shown first.
  {
    id: "hotel",
    title: "Almost Heaven Hotel & Resort",
    tag: "UI / UX Design",
    category: "design",
    desc: "Luxury hospitality booking interface highlighting room tiers, reservation selectors, resort amenities, and photo galleries.",
    src: "/Hotel.png",
    link: "https://iancarlo.my.canva.site/almost-heaven-hotel",
    displayUrl: "almost-heaven-hotel",
    linkType: "live",
    status: "live",
    stack: ["Canva", "UI/UX Prototyping"],
  },
  {
    id: "zol",
    title: "ZOL Esports Landing Page",
    tag: "UI / UX Design",
    category: "design",
    desc: "Comprehensive esports organization layout featuring team rosters, tournament schedules, news blocks, and immersive yellow-gold branding.",
    src: "/zol.png",
    link: "https://iancarlo.my.canva.site/zol-esports",
    displayUrl: "zol-esports",
    linkType: "live",
    status: "live",
    stack: ["Canva", "UI/UX Prototyping"],
  },
  {
    id: "taylor",
    title: "Taylor Swift TTPD Store & Tour Portal",
    tag: "UI / UX Design",
    category: "design",
    desc: "The Tortured Poets Department album store and Eras Tour interactive concept page featuring music players and merch grids.",
    src: "/PrelimProj_Taylor.png",
    link: "https://iancarlo.my.canva.site/taylor-swift",
    displayUrl: "taylor-swift",
    linkType: "live",
    status: "live",
    stack: ["Canva", "UI/UX Prototyping"],
  },
  {
    id: "ronaldo",
    title: "Cristiano Ronaldo Web Portal",
    tag: "UI / UX Design",
    category: "design",
    desc: "Dynamic athletic tribute site featuring match countdowns, fixture schedules, career bios, and photo grids.",
    src: "/ronaldo-portal.png",
    link: "https://iancarlo.my.canva.site/ronaldo-portal",
    displayUrl: "ronaldo-portal",
    linkType: "live",
    status: "live",
    stack: ["Canva", "UI/UX Prototyping"],
  },
  {
    id: "photography",
    title: "Photography Portfolio & Visual Arts",
    tag: "Visual Arts",
    category: "design",
    desc: "A curated collection of professional photography compositions, lighting studies, and visual storytelling works.",
    src: "/icgv-photography.png",
    link: "https://iancarlo.my.canva.site/icgv-photography",
    displayUrl: "icgv-photography",
    linkType: "live",
    status: "live",
    stack: ["Canva"],
  },
];
