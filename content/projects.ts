export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  role: string;
  highlight: string; // one line on the card: your part, or a real result
  featured: boolean;
  status: "live" | "in-progress" | "archived";
  links: { live?: string; repo?: string; caseStudy?: boolean };
  images: { src: string; alt: string; width: number; height: number }[];
  year?: number;
};

const gh = "https://github.com/anjulanadeeshan";
const shot = (slug: string, name: string, alt: string, width = 1440, height = 900) => ({
  src: `/projects/${slug}/${name}.webp`,
  alt,
  width,
  height,
});

// TODO(Anjula): where you have a real result (users, bookings, time saved), use it as the highlight.
// The home page carousel starts with the first project and follows this order.
export const projects: Project[] = [
  {
    slug: "syncflow",
    title: "SyncFlow",
    summary: "Keeps a student's projects, deadlines, time and logbook in one place.",
    stack: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Prisma"],
    role: "Full-stack developer",
    highlight: "I built the web app, API, database schema and CI pipeline.",
    featured: true,
    status: "in-progress",
    links: { repo: `${gh}/syncflow`, caseStudy: true },
    images: [
      shot("syncflow", "dashboard", "SyncFlow dashboard across all projects"),
      shot("syncflow", "project-board", "SyncFlow Kanban project board"),
      shot("syncflow", "milestones", "SyncFlow milestones with countdowns"),
    ],
    year: 2026,
  },
  {
    slug: "loomora",
    title: "Loomora",
    summary: "A fashion storefront with a protected admin workspace to run it.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Docker", "Tailwind CSS"],
    role: "Full-stack developer",
    highlight: "I built the storefront, admin workspace and API, and deployed them.",
    featured: true,
    status: "live",
    links: { live: "https://loomora-web.netlify.app", repo: `${gh}/loomora-ecommerce`, caseStudy: true },
    images: [shot("loomora", "home", "Loomora storefront home page")],
    year: 2026,
  },
  {
    slug: "coolcodex",
    title: "CoolCodex",
    summary: "Website for a software company building POS, ERP, mobile and cloud solutions for tourism and hospitality businesses.",
    stack: ["React", "Tailwind CSS"],
    role: "Designer and developer",
    highlight: "I designed and built it, and it is live for the company.",
    featured: true,
    status: "live",
    // TODO(Anjula): add repo: "https://github.com/..." here to show a Code button.
    links: { live: "https://coolcode.tech/", caseStudy: true },
    images: [
      shot("coolcodex", "home", "CoolCodex home page in the dark theme", 1350, 844),
      shot("coolcodex", "services", "CoolCodex services, each with an illustrated interface mockup", 1350, 844),
      shot("coolcodex", "success-stories", "CoolCodex carousel of delivered projects", 1350, 844),
      shot("coolcodex", "home-light", "CoolCodex home page in the light theme", 1350, 844),
    ],
    year: 2026,
  },
  {
    slug: "salon-vindy",
    title: "Salon Vindy",
    summary: "Lets salon customers check prices and book on WhatsApp from a phone.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    role: "Designer and developer",
    highlight: "I designed and built it, and it is live for the salon.",
    featured: true,
    status: "live",
    links: { live: "https://salon-vindy.netlify.app", repo: `${gh}/salon-vindy`, caseStudy: true },
    images: [
      shot("salon-vindy", "desktop", "Salon Vindy home page on desktop", 1440, 717),
      shot("salon-vindy", "home", "Salon Vindy home page on a phone", 780, 1688),
      shot("salon-vindy", "services", "Salon Vindy services and prices on a phone", 780, 1688),
      shot("salon-vindy", "about", "Salon Vindy about and contact page on a phone", 780, 1688),
    ],
    year: 2026,
  },
  {
    slug: "serendia-gems",
    title: "Serendia Gems",
    summary: "Presents Sri Lankan gemstones to buyers with collections and product pages.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    role: "Contributor, team project",
    highlight: "I centralised the product data and added not-found handling.",
    featured: true,
    status: "live",
    links: { live: "https://www.serendiagem.com/", repo: "https://github.com/Bashitha267/serendiagems", caseStudy: true },
    // TODO(Anjula): this screenshot looks grey because it was captured with the site's hero overlay and no
    // hero text. Retake it once the page has fully loaded and replace public/projects/serendia-gems/home.webp.
    images: [shot("serendia-gems", "home", "Serendia Gems home page", 1440, 708)],
    year: 2026,
  },
  {
    slug: "warehouse-management-system",
    title: "Warehouse Management System",
    summary: "Stock, suppliers, invoices and point of sale, built by a team.",
    stack: ["React", "TypeScript", "Laravel", "PHP"],
    role: "Frontend developer in a team",
    highlight: "I built the cashier POS terminal and its role guards.",
    featured: true,
    status: "in-progress",
    links: { repo: "https://github.com/NirmalFdo183/WMS-Frontend", caseStudy: true },
    images: [shot("wms", "dashboard", "Warehouse dashboard with delivery and dispatch figures", 1440, 933)],
    year: 2026,
  },
];

export const earlierWork = [
  { title: "Family Health Care Service Management System", repo: `${gh}/FamilyHealthCareSys` },
  { title: "Movie app", repo: `${gh}/movie-app` },
  { title: "YouTube Data API tutorial finder", repo: `${gh}/youtube_vedio` },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
