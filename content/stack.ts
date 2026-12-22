import { projects } from "./projects";

// ---------- Technologies ----------

export type Technology = {
  category: string;
  use: string; // how I use it
  related: string[];
  // Projects whose case study or repository shows it, on top of those that list it in their stack.
  alsoIn?: string[];
};

const every = projects.map(({ slug }) => slug);

export const technologies: Record<string, Technology> = {
  HTML: { category: "User interface", use: "I use HTML for semantic structure, so pages work with keyboards, screen readers and search engines.", related: ["CSS", "React"], alsoIn: every },
  "Tailwind CSS": { category: "User interface", use: "I use Tailwind CSS to style responsive layouts and keep spacing, colour and type consistent.", related: ["CSS", "React", "Next.js"] },
  CSS: { category: "User interface", use: "I use CSS for layout, themes and motion, often in place of a JavaScript library.", related: ["HTML", "Tailwind CSS"], alsoIn: every },

  "Next.js": { category: "Frontend", use: "I use Next.js to build React sites and web apps with routing, server rendering and optimised images.", related: ["React", "TypeScript", "NestJS", "Tailwind CSS"] },
  React: { category: "Frontend", use: "I use React to build responsive interfaces, reusable components, interactive dashboards and application workflows.", related: ["TypeScript", "Next.js", "Tailwind CSS"] },
  TypeScript: { category: "Frontend", use: "I use TypeScript to describe data and catch mistakes early, in interfaces and in APIs.", related: ["JavaScript", "React", "Next.js", "NestJS"] },
  JavaScript: { category: "Frontend", use: "I use JavaScript in the browser and, with Node.js, on the server.", related: ["TypeScript", "React", "Node.js"], alsoIn: ["loomora"] },

  NestJS: { category: "Backend", use: "I use NestJS to build structured REST APIs with modular application architecture.", related: ["TypeScript", "Node.js", "Prisma", "PostgreSQL"] },
  "Node.js": { category: "Backend", use: "I use Node.js to run JavaScript and TypeScript APIs.", related: ["Express", "NestJS", "JavaScript"] },
  Express: { category: "Backend", use: "I use Express to build REST APIs with protected admin routes.", related: ["Node.js", "MongoDB", "React"] },
  Laravel: { category: "Backend", use: "I use Laravel for PHP APIs with authentication and roles.", related: ["PHP", "MySQL", "React"] },
  PHP: { category: "Backend", use: "I use PHP on the server through Laravel.", related: ["Laravel"] },

  Prisma: { category: "Database", use: "I use Prisma to define the database schema and query it with types.", related: ["PostgreSQL", "NestJS", "TypeScript"] },
  PostgreSQL: { category: "Database", use: "I use PostgreSQL to store related application data, such as projects, tasks and time entries.", related: ["Prisma", "NestJS"] },
  MongoDB: { category: "Database", use: "I use MongoDB to store shop data as documents.", related: ["Express", "Node.js"] },
  MySQL: { category: "Database", use: "I use MySQL as a relational database.", related: ["Laravel", "PHP"] },

  Netlify: { category: "Deployment", use: "I use Netlify to host websites and frontends.", related: ["React", "Next.js"], alsoIn: ["loomora", "coolcodex", "salon-vindy", "serendia-gems"] },
  Vercel: { category: "Deployment", use: "I use Vercel to host web apps.", related: ["Next.js", "React"] },
  Docker: { category: "Deployment", use: "I use Docker to containerise backend applications and create consistent deployment environments.", related: ["Linux", "Express", "Node.js"] },
  Linux: { category: "Deployment", use: "I use Linux from the command line and as the base for containers.", related: ["Docker"] },

  Git: { category: "Development tools", use: "I use Git to work in branches and review changes through pull requests.", related: ["GitHub Actions"], alsoIn: ["warehouse-management-system", "serendia-gems"] },
  "GitHub Actions": { category: "Development tools", use: "I use GitHub Actions to run tests and checks on every change.", related: ["Git"], alsoIn: ["syncflow"] },
  Figma: { category: "Development tools", use: "I use Figma to plan layouts before building them.", related: ["HTML", "CSS"] },
};

export const projectsUsing = (name: string) =>
  projects.filter(({ slug, stack }) => stack.includes(name) || technologies[name]?.alsoIn?.includes(slug));

// ---------- Diagrams ----------

// request: data moves this way while the app runs. foundation: one is built on or with the other.
// deploy: where it runs. tool: supports development, not part of the running app.
export type LinkKind = "request" | "foundation" | "deploy" | "tool";

export type DiagramNode = {
  name: string;
  row: number;
  note?: string; // its part in this project
  about?: string; // explains parts that are not technologies
  mine?: boolean; // my contribution in a team project
};
// Columns run from 0 to 3. A connection can start at a whole group, by its title.
export type DiagramGroup = { title: string; column: number; nodes: (DiagramNode & { column?: number })[] };
export type Connection = [from: string, to: string, kind: LinkKind, label?: string];
export type Diagram = { groups: DiagramGroup[]; connections: Connection[] };

const DEPLOY = 6;
const TOOLS = 7.75;
const list = (...names: string[]) => names.map((name, row) => ({ name, row }));
const across = (row: number, ...names: string[]) => names.map((name, column) => ({ name, row, column }));

export const stackDiagram: Diagram = {
  groups: [
    { title: "01 User interface", column: 0, nodes: list("HTML", "Tailwind CSS", "CSS") },
    { title: "02 Frontend", column: 1, nodes: list("Next.js", "React", "TypeScript", "JavaScript") },
    { title: "03 Backend and APIs", column: 2, nodes: list("NestJS", "Node.js", "Express", "Laravel", "PHP") },
    { title: "04 Database", column: 3, nodes: list("Prisma", "PostgreSQL", "MongoDB", "MySQL") },
    { title: "05 Infrastructure and deployment", column: 0, nodes: across(DEPLOY, "Netlify", "Vercel", "Docker", "Linux") },
    { title: "06 Development tools", column: 0, nodes: across(TOOLS, "Git", "GitHub Actions", "Figma") },
  ],
  connections: [
    ["HTML", "React", "foundation"],
    ["Tailwind CSS", "React", "foundation"],
    ["Tailwind CSS", "CSS", "foundation"],
    ["Next.js", "React", "foundation"],
    ["React", "TypeScript", "foundation"],
    ["TypeScript", "JavaScript", "foundation"],
    ["Next.js", "NestJS", "request"],
    ["React", "Express", "request"],
    ["React", "Laravel", "request"],
    ["NestJS", "Node.js", "foundation"],
    ["Node.js", "Express", "foundation"],
    ["Laravel", "PHP", "foundation"],
    ["NestJS", "Prisma", "request"],
    ["Prisma", "PostgreSQL", "request"],
    ["Express", "MongoDB", "request"],
    ["Laravel", "MySQL", "request"],
    ["02 Frontend", "Netlify", "deploy"],
    ["02 Frontend", "Vercel", "deploy"],
    ["03 Backend and APIs", "Docker", "deploy"],
    ["Docker", "Linux", "deploy"],
    ["Git", "GitHub Actions", "tool"],
  ],
};

export type ProjectDiagram = Diagram & {
  slug: string;
  description?: string; // replaces the project's summary
  facts: [label: string, value: string][];
};

const website = (nextNote: string, reactNote: string): DiagramGroup => ({
  title: "Website",
  column: 1.5,
  nodes: [
    { name: "TypeScript", row: 0, note: "Language" },
    { name: "Next.js", row: 1, note: nextNote },
    { name: "React", row: 2, note: reactNote },
    { name: "Tailwind CSS", row: 3, note: "Styling" },
  ],
});
const websiteLinks: Connection[] = [
  ["TypeScript", "Next.js", "foundation"],
  ["Next.js", "React", "foundation"],
  ["React", "Tailwind CSS", "foundation"],
  ["Website", "Netlify", "deploy"],
];
const netlify: DiagramGroup = { title: "Hosting", column: 1.5, nodes: [{ name: "Netlify", row: DEPLOY, note: "Hosting" }] };

export const projectDiagrams: ProjectDiagram[] = [
  {
    slug: "syncflow",
    description: "A student productivity platform connecting project management, time tracking, learning progress and weekly logbooks.",
    facts: [
      ["Architecture", "Modular monolith"],
      ["Data flow", "Next.js and React → REST API → NestJS → Prisma → PostgreSQL"],
      ["Testing", "GitHub Actions runs the tests"],
    ],
    groups: [
      { title: "Frontend", column: 0, nodes: [{ name: "Next.js", row: 1, note: "Web app" }, { name: "React", row: 2, note: "Interface" }, { name: "TypeScript", row: 3, note: "Language" }] },
      { title: "Backend", column: 1, nodes: [{ name: "NestJS", row: 1, note: "REST API" }] },
      { title: "ORM", column: 2, nodes: [{ name: "Prisma", row: 1, note: "Schema and queries" }] },
      { title: "Database", column: 3, nodes: [{ name: "PostgreSQL", row: 1, note: "Database" }] },
      { title: "Continuous integration", column: 0.5, nodes: [{ name: "GitHub Actions", row: DEPLOY, note: "Tests and checks" }] },
    ],
    connections: [
      ["Next.js", "React", "foundation"],
      ["React", "TypeScript", "foundation"],
      ["Next.js", "NestJS", "request", "REST"],
      ["NestJS", "Prisma", "request"],
      ["Prisma", "PostgreSQL", "request"],
      ["Frontend", "GitHub Actions", "tool"],
      ["Backend", "GitHub Actions", "tool"],
    ],
  },
  {
    slug: "loomora",
    description: "A full-stack fashion e-commerce platform with customer shopping experiences and a protected administration workspace.",
    facts: [
      ["Data flow", "Storefront and admin → Express API → MongoDB Atlas"],
      ["Services", "Cloudinary stores images, Brevo sends email"],
      ["Hosting", "Frontend on Netlify. API in Docker on a VPS, behind Nginx with HTTPS"],
    ],
    groups: [
      {
        title: "People use",
        column: 0,
        nodes: [
          { name: "Storefront", row: 1, note: "For customers", about: "Search, shopping bag, checkout and order tracking for customers." },
          { name: "Admin", row: 2, note: "Protected workspace", about: "Products, orders and customers for administrators. The API checks access to every admin route." },
        ],
      },
      { title: "Frontend", column: 1, nodes: [{ name: "React", row: 1, note: "Both interfaces" }, { name: "Tailwind CSS", row: 2, note: "Styling" }] },
      { title: "Backend", column: 2, nodes: [{ name: "Express", row: 1, note: "REST API" }, { name: "Node.js", row: 2, note: "Runtime" }] },
      {
        title: "Data and services",
        column: 3,
        nodes: [
          { name: "MongoDB", row: 1, note: "Atlas database" },
          { name: "Cloudinary", row: 2, note: "Image storage", about: "Hosts product and profile images. Only their addresses are saved in the database." },
          { name: "Brevo", row: 3, note: "Email", about: "Sends transactional email, such as password recovery." },
        ],
      },
      {
        title: "Hosting",
        column: 1,
        nodes: [
          { name: "Netlify", row: DEPLOY, note: "Frontend hosting" },
          { name: "Docker", row: DEPLOY, column: 2, note: "API container" },
          { name: "Nginx", row: DEPLOY, column: 3, note: "HTTPS proxy", about: "Receives HTTPS requests and passes them to the API container." },
          { name: "VPS", row: 7.5, column: 2, note: "Server", about: "The server that runs the API container." },
        ],
      },
    ],
    connections: [
      ["Storefront", "React", "foundation"],
      ["Admin", "React", "foundation"],
      ["React", "Tailwind CSS", "foundation"],
      ["React", "Express", "request", "REST"],
      ["Express", "Node.js", "foundation"],
      ["Express", "MongoDB", "request"],
      ["Express", "Cloudinary", "request"],
      ["Express", "Brevo", "request"],
      ["Frontend", "Netlify", "deploy"],
      ["Backend", "Docker", "deploy"],
      ["Nginx", "Docker", "deploy"],
      ["Docker", "VPS", "deploy"],
    ],
  },
  {
    slug: "coolcodex",
    facts: [["Data flow", "Newsletter form → /api/subscribe"], ["Hosting", "Netlify"]],
    groups: [
      { title: "Website", column: 0.75, nodes: [{ name: "React", row: 1, note: "Single-page site" }, { name: "Tailwind CSS", row: 2, note: "Styling" }] },
      { title: "Newsletter", column: 2.25, nodes: [{ name: "Subscribe", row: 1, note: "/api/subscribe", about: "The endpoint that receives the newsletter form." }] },
      { ...netlify, column: 0.75 },
    ],
    connections: [
      ["React", "Tailwind CSS", "foundation"],
      ["React", "Subscribe", "request", "Form"],
      ["Website", "Netlify", "deploy"],
    ],
  },
  {
    slug: "salon-vindy",
    facts: [["Data flow", "Data files → Next.js → WhatsApp"], ["Backend", "None: no accounts or payments"], ["Hosting", "Netlify"]],
    groups: [
      { title: "Content", column: 0, nodes: [{ name: "Data files", row: 1, note: "Services and prices", about: "Services, prices, offers and gallery entries, each updated in one file." }] },
      website("Pages", "Interface"),
      { title: "Booking", column: 3, nodes: [{ name: "WhatsApp", row: 1, note: "Ready message", about: "Every booking opens WhatsApp with a message already written." }] },
      netlify,
    ],
    connections: [["Data files", "Next.js", "request"], ["Next.js", "WhatsApp", "request", "Booking"], ...websiteLinks],
  },
  {
    slug: "serendia-gems",
    facts: [["My contribution", "Centralised product data and not-found handling"], ["Data flow", "Product data → product pages"], ["Hosting", "Netlify"]],
    groups: [
      { title: "Content", column: 0, nodes: [{ name: "Product data", row: 1, note: "One module", mine: true, about: "My work: product details moved into one module, so each product is edited once." }] },
      website("Product pages", "Interface and cart"),
      { title: "Missing products", column: 3, nodes: [{ name: "Not found", row: 1, note: "Clear message", mine: true, about: "My work: a proper page for a product that does not exist." }] },
      netlify,
    ],
    connections: [["Product data", "Next.js", "request"], ["Next.js", "Not found", "request"], ...websiteLinks],
  },
  {
    slug: "warehouse-management-system",
    facts: [["My contribution", "Cashier POS terminal and role-based access guards"], ["Data flow", "React → REST API → Laravel"], ["Team", "Other parts were built together, through pull requests"]],
    groups: [
      {
        title: "Screens",
        column: 0,
        nodes: [
          { name: "Cashier POS", row: 1, note: "Checkout terminal", mine: true, about: "My work: the point of sale terminal, with the total and pay button always in reach." },
          { name: "Role guards", row: 2, note: "Access by role", mine: true, about: "My work: cashiers only reach the screens meant for them." },
          { name: "Other screens", row: 3, note: "Built by the team", about: "Stock, suppliers, invoices, shops, returns and reports, built by the team." },
        ],
      },
      { title: "Frontend", column: 1.5, nodes: [{ name: "React", row: 1, note: "Web client" }, { name: "TypeScript", row: 2, note: "Language" }] },
      { title: "Backend", column: 3, nodes: [{ name: "Laravel", row: 1, note: "REST API" }, { name: "PHP", row: 2, note: "Language" }] },
    ],
    connections: [
      ["Cashier POS", "React", "foundation"],
      ["Role guards", "React", "foundation"],
      ["Other screens", "React", "foundation"],
      ["React", "TypeScript", "foundation"],
      ["React", "Laravel", "request", "REST"],
      ["Laravel", "PHP", "foundation"],
    ],
  },
];
