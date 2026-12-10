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
  /** Seconds this slide stays on screen (default 3.5). */
  seconds?: number;
};

/** A full-page screenshot and its pixel size. */
export type ScreenCapture = {
  src: string;
  width: number;
  height: number;
  /** Smaller copies (same name + "-300" / "-450"), so the phone screens stay crisp at 100% zoom. */
  responsive?: boolean;
  /** A 720px-wide copy (same name + "-720") for desktop windows on regular (non-retina) screens. */
  wide?: boolean;
};

export interface ProjectItem {
  id: string;
  title: string;
  /** Year it was built (or is being built), shown beside the tag. */
  year?: string;
  /** Who built it, e.g. "Solo" or "Team of 4". */
  role?: string;
  /** Short name for the Projects list when the title is long (the full title shows in details). */
  name?: string;
  tag: string;
  /** Has AI features: shows an "AI" badge beside the status. */
  ai?: boolean;
  category: ProjectCategory;
  desc: string;
  /** One short line for the Projects list (the full `desc` is on the details page). */
  summary?: string;
  /** Screenshot. Tall full-page captures get a scroll preview. */
  src: string;
  link: string;
  /** Shown in the browser frame instead of the real address (the link itself stays the same). */
  displayUrl?: string;
  /** Optional full-page mobile screenshot (393px-wide capture), scrolled inside a phone frame instead of `src`. */
  phoneScreen?: ScreenCapture;
  /** Optional screen recording for the phone (plays instead of scrolling `phoneScreen`). */
  phoneVideo?: string;
  /** Optional full-page desktop screenshot, scrolled in the device showcase. */
  desktopScreen?: ScreenCapture;
  /** Optional screen recording for the desktop window (short, silent, loops). */
  desktopVideo?: string;
  /**
   * Short silent intro that fills the whole device showcase instead of a desktop window.
   * Wide screens show `desktop` behind the phone (which keeps scrolling `phoneScreen`); phones show `mobile` on its own.
   */
  intro?: { desktop: string; mobile: string };
  /** Optional full product demo (with sound), opened from a "Watch demo" button. */
  demoVideo?: string;
  /** Still frame shown before the demo video plays. */
  demoPoster?: string;
  /** Square icon (the app's or project's own logo), shown on the Projects page and its details. */
  icon?: string;
  /** Animated mascot shown in the device showcase. */
  mascot?: "pawi";
  /** "Add to home screen" steps per phone, shown in the details panel. */
  installSteps?: { device: string; browser: string; steps: string[] }[];
  /** Gets its own large device showcase (home page and All Projects) instead of a grid card. */
  showcase?: boolean;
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
  /** Key features, shown as a checklist in the details panel. */
  highlights?: string[];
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
  // Shipped apps first: the Projects page highlights them (Api first)
  {
    id: "api",
    year: "2026",
    role: "Solo",
    title: "Api",
    tag: "Quiz Bee Game",
    ai: true,
    category: "websites-apps",
    desc: "A real-time quiz bee for classrooms, friends and family. Questions show on the big screen and everyone answers on their phones, with no app to install.",
    summary: "A live quiz bee everyone answers from their phones.",
    src: "/apps/api-mobile.webp",
    phoneScreen: { src: "/apps/api-mobile.webp", width: 590, height: 7155, responsive: true },
    desktopScreen: { src: "/apps/api-desktop.webp", width: 1440, height: 2576, wide: true },
    demoVideo: "/videos/api-demo.mp4",
    demoPoster: "/videos/api-poster.webp",
    icon: "/apps/api.svg",
    showcase: true,
    link: "https://api.ianventura.com",
    displayUrl: "api.ianventura.com",
    linkType: "live",
    status: "live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini", "Vercel"],
    highlights: [
      "Host on the big screen, players join from their phones with a code or QR",
      "Quiz bee, recitation and practice modes, with teams and a live leaderboard",
      "Real-time answers and scores with Supabase",
      "Generate a question deck with Gemini from a topic, your notes or a PDF, with set difficulty",
      "Starter decks plus shareable decks, and results by class section",
      "Works like an app on phones, no install needed",
    ],
  },
  {
    id: "tali",
    year: "2026",
    role: "Solo",
    title: "Tali",
    tag: "Study App",
    ai: true,
    category: "websites-apps",
    desc: "An AI study planner and Pomodoro timer with focus analytics, guided by Tali the beagle. Syncs across devices and installs on the home screen.",
    summary: "An AI study planner and focus timer, guided by a beagle.",
    src: "/apps/tali-mobile.webp",
    phoneScreen: { src: "/apps/tali-mobile.webp", width: 590, height: 16185, responsive: true },
    desktopScreen: { src: "/apps/tali-desktop.webp", width: 1440, height: 6541, wide: true },
    demoVideo: "/videos/tali-demo.mp4",
    demoPoster: "/videos/tali-poster.webp",
    icon: "/apps/tali.svg",
    showcase: true,
    link: "https://tali.ianventura.com",
    displayUrl: "tali.ianventura.com",
    linkType: "live",
    status: "live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini", "Vercel"],
    highlights: [
      "Pomodoro timer with focus analytics and study streaks",
      "AI study planner and study coach powered by Gemini",
      "Focus soundscapes and shareable progress cards",
      "Sign in to sync sessions across devices with Supabase",
      "Installable on iPhone and Android home screens",
    ],
  },
  {
    id: "pawi",
    year: "2026",
    role: "Solo",
    title: "Pawi",
    tag: "AI Chatbot SaaS",
    ai: true,
    category: "websites-apps",
    desc: "A multi-tenant AI chatbot SaaS for Philippine small businesses. It answers customers 24/7 in English, Tagalog and Taglish from the owner's own info and FAQs, captures leads and takes booking requests.",
    summary: "An AI chatbot that answers customers for small businesses.",
    // Full-page capture of the live landing page, so the preview can scroll
    src: "/pawi/landing-full.webp",
    // Full-page capture of the mobile site, scrolled inside a phone frame
    phoneScreen: { src: "/pawi/mobile-full.webp", width: 786, height: 12626, responsive: true },
    desktopScreen: { src: "/pawi/desktop-full.webp", width: 1440, height: 2589, wide: true },
    mascot: "pawi",
    icon: "/apps/pawi.svg",
    showcase: true,
    installSteps: [
      { device: "iPhone", browser: "Safari", steps: ["Tap Share", "Add to Home Screen"] },
      { device: "Android", browser: "Chrome", steps: ["Tap the ⋮ menu", "Add to Home screen or Install app"] },
    ],
    link: "https://pawi.ianventura.com",
    displayUrl: "pawi.ianventura.com",
    linkType: "live",
    status: "live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini", "Claude", "Vercel"],
    highlights: [
      "AI chat that replies in English, Tagalog or Taglish and never invents prices or availability",
      "Saves leads and booking requests through AI tool calls, validated on the server",
      "Chat page link plus a one-line website chat bubble for any site builder",
      "Owner dashboard for business info, FAQs, conversations, leads and bookings",
      "Multi-tenant security with Supabase Row Level Security on every table",
      "Plans with a 14-day free trial, GCash/Maya payments and an admin approval panel",
      "Owners can add the dashboard to their phone's home screen and open it like an app, no app store needed",
      "Follows the Data Privacy Act (RA 10173): privacy policy, account deletion and automatic data cleanup",
    ],
    caseStudy: {
      problem:
        "Small Filipino businesses answer the same questions all day on Facebook, websites and the phone, miss inquiries at night, and existing chatbots are English-only, expensive or make up answers.",
      built:
        "A SaaS where each business adds its info and FAQs and gets an AI chat page and a website chat bubble that answer only from that info and send leads and bookings to the owner's dashboard.",
      result:
        "A working MVP live on Vercel, tested on desktop and iPhone, supporting 8 business categories and 3 language modes.",
    },
  },
  {
    id: "terra",
    year: "2026",
    role: "Solo",
    title: "Terra",
    tag: "3D Geography Reviewer",
    category: "websites-apps",
    desc: "I made Terra for someone studying tourism. It's a 3D world reviewer: spin a realistic Earth, tap any country to learn its capital, currency, flag, landmarks, food and best time to visit, then quiz yourself until it sticks.",
    summary: "Spin a 3D Earth and learn every country by heart.",
    src: "/apps/terra-mobile.webp",
    phoneScreen: { src: "/apps/terra-mobile.webp", width: 590, height: 6917, responsive: true },
    desktopScreen: { src: "/apps/terra-desktop.webp", width: 1440, height: 3313, wide: true },
    // Short cinematic Earth intro (not a how-to demo); on wide screens the phone scrolls the landing page over it
    intro: {
      desktop: "/videos/terra-intro-desktop.mp4",
      mobile: "/videos/terra-intro-mobile.mp4",
    },
    icon: "/apps/terra.png",
    showcase: true,
    link: "https://terra.ianventura.com",
    displayUrl: "terra.ianventura.com",
    linkType: "live",
    status: "live",
    stack: ["Three.js", "JavaScript (ES6+)", "HTML5 / CSS3", "Cloudflare"],
    highlights: [
      "Realistic 3D Earth with satellite imagery up to 8K, terrain relief, ocean shine and drifting clouds",
      "Tap any of 194 countries for its capital, currency, languages, time zone, population and flag",
      "Tourism notes for every country: must-see places, food to try, festivals and the best time to visit",
      "8 quiz types (capitals, currencies, flags, continents, map, landmarks, food, reverse capitals) with mastery tracking",
      "Adapts to each device's GPU and memory, so it runs smoothly on phones and laptops alike",
    ],
  },
  {
    id: "afterglow",
    year: "2026",
    role: "Solo",
    title: "Afterglow",
    tag: "Photobooth App",
    category: "websites-apps",
    desc: "A photobooth for two that runs in the browser. Strike a few poses, pick a seasonal frame, add your names, and download a strip, Story, Feed or Profile picture in seconds. Photos never leave your device.",
    summary: "A photobooth for two that runs right in the browser.",
    src: "/apps/afterglow-mobile.webp",
    phoneScreen: { src: "/apps/afterglow-mobile.webp", width: 590, height: 8312, responsive: true },
    desktopScreen: { src: "/apps/afterglow-desktop.webp", width: 1440, height: 4488, wide: true },
    demoVideo: "/videos/afterglow-demo.mp4",
    demoPoster: "/videos/afterglow-poster.webp",
    icon: "/apps/afterglow.svg",
    showcase: true,
    link: "https://afterglow.ianventura.com",
    displayUrl: "afterglow.ianventura.com",
    linkType: "live",
    status: "live",
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Vercel"],
    highlights: [
      "2, 3, 4 or 6 poses with a countdown timer, using the phone, laptop or even a DSLR as the camera",
      "Seasonal frames that change by date (Christmas, New Year, Valentine's) plus Monthsary, Anniversary, Barkada and Film themes",
      "Exports a photo strip, Story (1080×1920), Feed (1080×1350) or Profile picture, drawn on Canvas",
      "Live filters like Soft Flash, Warm Film, Silver and Digicam that look the same on iPhone and Android",
      "Private by design: photos stay in the browser and are never uploaded",
      "Installs on the home screen and works offline",
    ],
  },
  {
    id: "autoservice",
    year: "2026",
    role: "Team of 4",
    title: "AutoService",
    tag: "Capstone",
    category: "websites-apps",
    desc: "Workshop management and analytics for independent auto repair shops: a marketing landing page plus customer, admin, and service-advisor portals. Built with Next.js, TypeScript, Tailwind CSS, and Supabase Auth.",
    summary: "Workshop management and analytics for auto repair shops.",
    // Full-page capture of the live site, so the preview can scroll
    src: "/autoservice-full.webp",
    link: "https://auto-service-lemon.vercel.app/",
    icon: "/apps/autoservice.webp",
    displayUrl: "autoservice",
    // Module slideshow (sample data only, no real customer information)
    gallery: [
      { src: "/autoservice-full.webp", label: "Landing page", path: "autoservice", pan: true, seconds: 13 },
      { src: "/autoservice/admin-operations.png", label: "Admin · Operations view", path: "autoservice/admin" },
      { src: "/autoservice/admin-bays.png", label: "Admin · Bays & slots", path: "autoservice/admin/bays" },
      { src: "/autoservice/admin-staff.png", label: "Admin · Staff & settings", path: "autoservice/admin/staff" },
      { src: "/autoservice/advisor-intake.png", label: "Service advisor · Intake & scheduling", path: "autoservice/intake" },
      { src: "/autoservice/customer-booking.png", label: "Customer · Book appointment", path: "autoservice/book" },
    ],
    linkType: "live",
    status: "in-progress",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    highlights: [
      "Separate portals for admins, service advisors and customers",
      "Job orders, mechanic dispatching and live bay scheduling",
      "Parts forecasting and customer approvals",
      "Rule-based prescriptive analytics in the customer portal",
      "Email and password sign-in with Supabase Auth and cookie sessions",
    ],
    featured: true,
  },
  {
    id: "felms",
    year: "2025",
    title: "FELMS — Library Management System",
    tag: "Academic System",
    category: "websites-apps",
    desc: "High-performance digital catalog and circulation platform utilizing NoSQL MongoDB aggregation pipelines.",
    summary: "A library catalog and borrowing system built on MongoDB.",
    src: "/felms/admin-dashboard.webp",
    link: "https://felms.onrender.com",
    icon: "/apps/felms.svg",
    displayUrl: "felms.onrender.com",
    gallery: [
      // Other students' names, IDs and photos are blurred in these screenshots
      { src: "/felms/sign-in.webp", label: "Librarian portal · Sign in", path: "felms.onrender.com/library" },
      { src: "/felms/admin-dashboard.webp", label: "Admin · Dashboard", path: "felms.onrender.com/dashboard", pan: true, seconds: 13 },
      { src: "/felms/issue-book.webp", label: "Librarian · Issue a book", path: "felms.onrender.com/issue-book", pan: true, seconds: 13 },
    ],
    linkType: "live",
    status: "live",
    stack: ["PHP", "MongoDB & NoSQL", "Render"],
    highlights: [
      "Admin dashboard with circulation, genre and overdue analytics",
      "Issue and return books by ISBN and student number",
      "Automatic penalties for overdue books",
      "Transaction history with search, filters and Excel export",
      "Reports built on MongoDB aggregation pipelines",
    ],
  },
  {
    id: "brewio",
    year: "2026",
    title: "Brewio — Café Ordering & POS",
    tag: "Order-Ahead + POS",
    category: "websites-apps",
    desc: "A café order-ahead site and point-of-sale system. Customers scan a QR code, customize their drink and place a pickup order. Baristas see online and walk-in orders in one live queue.",
    summary: "Order-ahead and point-of-sale for a small café.",
    src: "/brewio/landing-full.webp",
    link: "https://brewio.ianventura.com",
    icon: "/apps/brewio.svg",
    displayUrl: "brewio.ianventura.com",
    gallery: [
      // Sample orders only, no real customers
      { src: "/brewio/landing-full.webp", label: "Landing page", path: "brewio.ianventura.com", pan: true, seconds: 13 },
      { src: "/brewio/menu.webp", label: "Customer · Menu", path: "brewio.ianventura.com/menu" },
      { src: "/brewio/order-tracker.webp", label: "Customer · Live order tracker", path: "brewio.ianventura.com/order" },
      { src: "/brewio/pos-queue.webp", label: "Barista · Order queue", path: "brewio.ianventura.com/pos" },
      { src: "/brewio/pos-register.webp", label: "Cashier · Walk-in register", path: "brewio.ianventura.com/pos" },
      { src: "/brewio/pos-sales.webp", label: "Owner · Today's sales", path: "brewio.ianventura.com/pos" },
    ],
    linkType: "live",
    status: "live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    highlights: [
      "Order from a QR code or link: pick a size, sweetness and add-ons, then pay at pickup",
      "Live order tracker with a chime when the order is ready",
      "One queue for online and walk-in orders: New → Preparing → Ready → Claimed",
      "Walk-in register with cash, GCash and card, plus change computation",
      "Beans loyalty rewards, stock tracking and a daily sales dashboard",
      "Turso (SQLite) database, PIN-protected staff POS and a public demo mode",
    ],
  },
  // Console Applications
  {
    id: "cs50p-review",
    title: "cs50p-review (CS50P Final Project)",
    name: "CS50",
    tag: "Python Package",
    category: "console-application",
    desc: "A custom command-line tool and code reviewer for Python. Install via terminal with `pip install cs50p-python-reviewer-ian`, then simply type `cs50p-review` to run it.",
    summary: "A command-line code reviewer for Python, installed with pip.",
    src: "/cs50project.png",
    link: "https://github.com/iancarlogv21/cs50p-python-reviewer",
    icon: "/apps/cs50p.svg",
    displayUrl: "cs50-python-reviewer",
    linkType: "repo",
    status: "open-source",
    stack: ["Python", "GitHub"],
    highlights: [
      "Published on PyPI: pip install cs50p-python-reviewer-ian",
      "Run it from the terminal with the cs50p-review command",
      "Reviews Python code like a study tool for CS50P learners",
      "Final project for Harvard's CS50P course",
    ],
  },
  // Design (UI/UX). Almost Heaven is shown first.
  {
    id: "hotel",
    year: "2024",
    title: "Almost Heaven Hotel & Resort",
    name: "Almost Heaven",
    tag: "UI / UX Design",
    category: "design",
    desc: "Luxury hospitality booking interface highlighting room tiers, reservation selectors, resort amenities, and photo galleries.",
    summary: "A resort booking site with rooms, amenities and galleries.",
    src: "/Hotel.webp",
    link: "https://iancarlo.my.canva.site/almost-heaven-hotel",
    icon: "/apps/almost-heaven.svg",
    displayUrl: "almost-heaven-hotel",
    linkType: "live",
    status: "live",
    stack: ["Canva", "UI/UX Prototyping"],
  },
  {
    id: "zol",
    year: "2024",
    title: "ZOL Esports Landing Page",
    name: "ZOL Esports",
    tag: "UI / UX Design",
    category: "design",
    desc: "Comprehensive esports organization layout featuring team rosters, tournament schedules, news blocks, and immersive yellow-gold branding.",
    summary: "An esports team site with rosters, schedules and news.",
    src: "/zol.webp",
    link: "https://iancarlo.my.canva.site/zol-esports",
    icon: "/apps/zol.svg",
    displayUrl: "zol-esports",
    linkType: "live",
    status: "live",
    stack: ["Canva", "UI/UX Prototyping"],
  },
  {
    id: "taylor",
    year: "2024",
    title: "Taylor Swift TTPD Store & Tour Portal",
    name: "TTPD",
    tag: "UI / UX Design",
    category: "design",
    desc: "The Tortured Poets Department album store and Eras Tour interactive concept page featuring music players and merch grids.",
    summary: "A TTPD album store and Eras Tour concept page.",
    src: "/PrelimProj_Taylor.webp",
    link: "https://iancarlo.my.canva.site/taylor-swift",
    icon: "/apps/taylor.svg",
    displayUrl: "taylor-swift",
    linkType: "live",
    status: "live",
    stack: ["Canva", "UI/UX Prototyping"],
  },
  {
    id: "ronaldo",
    title: "Cristiano Ronaldo Web Portal",
    name: "CR7",
    tag: "UI / UX Design",
    category: "design",
    desc: "Dynamic athletic tribute site featuring match countdowns, fixture schedules, career bios, and photo grids.",
    summary: "A Ronaldo tribute site with match countdowns and fixtures.",
    src: "/ronaldo-portal.webp",
    link: "https://iancarlo.my.canva.site/ronaldo-portal",
    icon: "/apps/cr7.svg",
    displayUrl: "ronaldo-portal",
    linkType: "live",
    status: "live",
    stack: ["Canva", "UI/UX Prototyping"],
  },
  {
    id: "photography",
    title: "Photography Portfolio & Visual Arts",
    name: "Photography",
    tag: "Visual Arts",
    category: "design",
    desc: "A curated collection of professional photography compositions, lighting studies, and visual storytelling works.",
    summary: "A photo portfolio of compositions and visual stories.",
    src: "/icgv-photography.webp",
    link: "https://iancarlo.my.canva.site/icgv-photography",
    icon: "/apps/photography.svg",
    displayUrl: "icgv-photography",
    linkType: "live",
    status: "live",
    stack: ["Canva"],
  },
];

/**
 * srcSet pairing a card/slide image with its 600px copy (same name, "-600.webp"),
 * so small cards decode a quarter of the pixels. Use with sizes="auto" on lazy images.
 */
export function smallSrcSet(src: string) {
  return `${src.replace(/\.(webp|png|jpe?g)$/, "-600.webp")} 600w, ${src} 1400w`;
}

/** srcSet for a capture with smaller copies, or undefined. */
export function captureSrcSet(c: ScreenCapture) {
  const base = c.src.replace(/\.webp$/, "");
  if (c.wide) return `${base}-720.webp 720w, ${c.src} ${c.width}w`;
  if (!c.responsive) return undefined;
  return `${base}-300.webp 300w, ${base}-450.webp 450w, ${c.src} ${c.width}w`;
}
