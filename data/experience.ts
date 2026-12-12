// data/experience.ts
// Single source for the experience timeline (home section + full history).

export type ExperienceType = "education" | "project" | "credential" | "community";

export type Experience = {
  id: string;
  year: string;
  title: string;
  org: string;
  desc: string;
  type: ExperienceType;
  tags?: string[];
  /** Ongoing right now: shows a live "Now" badge. */
  current?: boolean;
  link?: string;
};

export const experienceTypes: Record<ExperienceType, string> = {
  education: "Education",
  project: "Projects",
  credential: "Credentials",
  community: "Community",
};

export const timeline: Experience[] = [
  {
    id: "bsit",
    year: "2026",
    title: "BS Information Technology — 4th Year",
    org: "City College of San Fernando, Pampanga",
    desc: "Current academic standing focusing on full-stack web engineering and enterprise system architecture.",
    type: "education",
    tags: ["Full-Stack", "System Architecture"],
    current: true,
  },
  {
    id: "shipped-apps",
    year: "2026",
    title: "Shipped Apps: Api, Tali & Pawi",
    org: "Personal Projects · Live on ianventura.com",
    desc: "Built and launched three live web apps end to end: a real-time quiz game, an AI study planner, and an AI chatbot for small businesses.",
    type: "project",
    tags: ["Next.js", "Supabase", "Gemini", "PWA"],
    current: true,
    link: "https://api.ianventura.com",
  },
  {
    id: "capstone",
    year: "2026",
    title: "Capstone Project",
    org: "AutoService",
    desc: "Building AutoService, a workshop management and analytics platform for independent auto repair shops: a marketing landing page plus customer, admin, and service-advisor portals.",
    type: "project",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    current: true,
    link: "https://auto-service-lemon.vercel.app/",
  },
  {
    id: "certs",
    year: "2026",
    title: "Certifications & Credentials",
    org: "Harvard CS50P, Cisco Networking Academy, Google Analytics, IBM SkillsBuild, Simplilearn",
    desc: "Earned industry-recognized credentials in Python and JavaScript programming, MongoDB, data analytics, cloud computing, generative AI, and cybersecurity fundamentals.",
    type: "credential",
    tags: ["Python", "JavaScript", "MongoDB", "Cloud", "Generative AI", "Cybersecurity"],
  },
  {
    id: "felms",
    year: "2025",
    title: "Advanced Systems & Case Studies",
    org: "FELMS & Full-Stack Systems",
    desc: "Engineered NoSQL MongoDB aggregation pipelines, digital library management portals, and comprehensive data analytics case studies.",
    type: "project",
    tags: ["MongoDB", "Node.js", "Data Analytics"],
    link: "https://felms.onrender.com",
  },
  {
    id: "design",
    year: "2024",
    title: "Design and UI Portals",
    org: "Immersive Web Concepts",
    desc: "Designed high-end brand layouts and interactive user interfaces including esports portals, luxury hotel booking, and music stores.",
    type: "project",
    tags: ["UI/UX", "Figma", "Frontend"],
  },
  {
    id: "foundations",
    year: "2023",
    title: "Programming Foundations",
    org: "Core Web Stack (PHP, MySQL, JavaScript)",
    desc: "Mastered relational database management, dynamic server-side scripting, and modern frontend styling with Tailwind CSS.",
    type: "education",
    tags: ["PHP", "MySQL", "JavaScript"],
  },
  {
    id: "community",
    year: "2022",
    title: "Tech Community & Collaborative Activities",
    org: "Peer Programming & Academic Projects",
    desc: "Engaged in collaborative software development machine problems, shared repositories, and peer code reviews with classmates.",
    type: "community",
    tags: ["Git", "Code Review", "Teamwork"],
  },
  {
    id: "jhs",
    year: "2018",
    title: "Junior High School ICT Student",
    org: "Foundational Computing & ICT",
    desc: "Built early technological foundations covering flowcharts and flow diagrams, operating systems, input device management, software installation strategies, and email communication.",
    type: "education",
    tags: ["ICT", "Operating Systems"],
  },
];
