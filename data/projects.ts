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

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  category: ProjectCategory;
  desc: string;
  /** Screenshot. Tall full-page captures get a scroll preview. */
  src: string;
  link: string;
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
    src: "/autoservice.png",
    link: "https://auto-service-lemon.vercel.app/",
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
    linkType: "repo",
    status: "open-source",
    stack: ["Python", "GitHub"],
  },
  // Design (UI/UX)
  {
    id: "zol",
    title: "ZOL Esports Landing Page",
    tag: "UI / UX Design",
    category: "design",
    desc: "Comprehensive esports organization layout featuring team rosters, tournament schedules, news blocks, and immersive yellow-gold branding.",
    src: "/zol.png",
    link: "https://iancarlo.my.canva.site/zol-esports",
    linkType: "live",
    status: "live",
    stack: ["Canva", "UI/UX Prototyping"],
  },
  {
    id: "hotel",
    title: "Almost Heaven Hotel & Resort",
    tag: "UI / UX Design",
    category: "design",
    desc: "Luxury hospitality booking interface highlighting room tiers, reservation selectors, resort amenities, and photo galleries.",
    src: "/Hotel.png",
    link: "https://iancarlo.my.canva.site/almost-heaven-hotel",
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
    linkType: "live",
    status: "live",
    stack: ["Canva"],
  },
];
