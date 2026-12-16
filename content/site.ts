export const site = {
  name: "Anjula Nadeeshan",
  role: "Full-Stack Developer",
  tagline:
    "Full-Stack Developer building SaaS and e-commerce with React, Next.js, Node.js and Laravel.",
  badge: "IEEE CS Chairperson",
  availability: "Open to internships / roles",
  location: "Gampaha, Sri Lanka",
  // Set NEXT_PUBLIC_SITE_URL once the domain is connected.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "anjulanadeeshan2002@gmail.com",
  github: "anjulanadeeshan",
  linkedin: "https://linkedin.com/in/anjulanadeeshan" as string | null,
  photo: "/me.webp" as string | null,
  cv: {
    path: "/cv/Anjula-Nadeeshan-CV.pdf",
    fileName: "Anjula-Nadeeshan-CV.pdf",
  },
};

export const hasCv = process.env.NEXT_PUBLIC_HAS_CV === "true";

export const about = [
  "I am a Computer Science undergraduate in Gampaha, Sri Lanka, building full-stack web applications from responsive interfaces to secure APIs and admin dashboards.",
  "I work mainly with TypeScript, React, Next.js, Node.js and Laravel, and I am growing my DevOps practice through CI/CD and deployments. I also lead the IEEE Computer Society as Chairperson.",
];

export const facts = [
  "Computer Science undergraduate",
  "Gampaha, Sri Lanka",
  "IEEE CS Chairperson",
];
