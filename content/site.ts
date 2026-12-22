export const site = {
  name: "Anjula Nadeeshan",
  role: "Full-Stack Developer",
  tagline:
    "I build SaaS and e-commerce apps with React, Next.js, Node.js and Laravel.",
  badge: "IEEE CS SBC UOJ Chairperson",
  availability: "Open to internships and roles",
  location: "Gampaha, Sri Lanka",
  // Set NEXT_PUBLIC_SITE_URL once the domain is connected.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "anjulanadeeshan2002@gmail.com",
  github: "anjulanadeeshan",
  linkedin: "https://linkedin.com/in/anjulanadeeshan" as string | null,
  cv: {
    path: "/cv/Anjula-Nadeeshan-CV.pdf",
    fileName: "Anjula-Nadeeshan-CV.pdf",
  },
};

export const hasCv = process.env.NEXT_PUBLIC_HAS_CV === "true";

export const about = {
  intro:
    "Hi, I'm Anjula, a Computer Science undergraduate at the University of Jaffna, currently living in Gampaha, Sri Lanka. I build full-stack web apps, from responsive interfaces to secure APIs and admin dashboards.",
  university: "University of Jaffna",
  degree: "Computer Science undergraduate",
  locationNote: "Currently living here",
  growing: "DevOps: CI/CD and deployments",
};

export const facts = [
  "Computer Science undergraduate",
  "Gampaha, Sri Lanka",
  "IEEE CS Chairperson",
];
